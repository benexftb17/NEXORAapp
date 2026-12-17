import { initializeApp } from "https://www.gstatic.com/firebasejs/13.4.0/firebase-app.js";

import {
  getAuth,
  setPersistence,
  browserLocalPersistence,
  browserSessionPersistence,
  inMemoryPersistence,
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithRedirect,
  getRedirectResult,
  signOut,
  onAuthStateChanged,
  updateProfile
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-auth.js";

import {
  getFirestore,
  doc,
  setDoc,
  getDoc
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-firestore.js";

import {
  getDatabase,
  ref,
  push,
  query,
  limitToLast,
  onValue,
  serverTimestamp
} from "https://www.gstatic.com/firebasejs/13.4.0/firebase-database.js";

const firebaseConfig = {
  apiKey: "AIzaSyASpdCy4DU9aOme0yBGWdBwmaSnKDafzgw",
  authDomain: "nexora-app-84359.firebaseapp.com",
  databaseURL: "https://nexora-app-84359-default-rtdb.firebaseio.com",
  projectId: "nexora-app-84359",
  storageBucket: "nexora-app-84359.firebasestorage.app",
  messagingSenderId: "699721688",
  appId: "1:699721688:web:0a99ad90eb1ade5615b4ad"
};

const app = initializeApp(firebaseConfig);
const firestoreDb = getFirestore(app);
const rtdb = getDatabase(app);
const auth = getAuth(app);
const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: "select_account" });

function withTimeout(promise, ms = 4000, fallbackValue = null) {
  let timerId;
  const timeoutPromise = new Promise((resolve) => {
    timerId = setTimeout(() => resolve(fallbackValue), ms);
  });
  return Promise.race([
    Promise.resolve(promise).catch(() => fallbackValue),
    timeoutPromise
  ]).finally(() => clearTimeout(timerId));
}

const persistenceReady = withTimeout((async () => {
  for (const mode of [browserLocalPersistence, browserSessionPersistence, inMemoryPersistence]) {
    try {
      await setPersistence(auth, mode);
      return;
    } catch (e) {}
  }
})(), 1500, null);

const DEFAULT_AVATAR =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="120" height="120" viewBox="0 0 120 120">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#8b5cf6"/>
          <stop offset="100%" stop-color="#3b82f6"/>
        </linearGradient>
      </defs>
      <rect width="120" height="120" rx="60" fill="url(#g)"/>
      <circle cx="60" cy="45" r="20" fill="#ffffff" fill-opacity="0.92"/>
      <path d="M24 102c4-19 19-30 36-30s32 11 36 30" fill="#ffffff" fill-opacity="0.92"/>
    </svg>`
  );

const authScreen = document.getElementById("authScreen");
const loginForm = document.getElementById("loginForm");
const registerForm = document.getElementById("registerForm");
const tabLogin = document.getElementById("tabLogin");
const tabRegister = document.getElementById("tabRegister");
const googleButton = document.getElementById("googleLogin");
const authMessage = document.getElementById("authMessage");

const headerGreeting = document.getElementById("headerGreeting");
const headerAvatar = document.getElementById("headerAvatar");
const profilePreview = document.getElementById("profilePreview");
const profilePhotoInput = document.getElementById("profilePhoto");
const profileDisplayName = document.getElementById("profileDisplayName");
const profileDisplayEmail = document.getElementById("profileDisplayEmail");
const profileNameInput = document.getElementById("profileNameInput");
const profileGenderSelect = document.getElementById("profileGenderSelect");
const profileLevelSelect = document.getElementById("profileLevelSelect");
const profileYearSelect = document.getElementById("profileYearSelect");
const profileBranchSelect = document.getElementById("profileBranchSelect");
const profileBranchGroup = document.getElementById("profileBranchGroup");
const saveProfileBtn = document.getElementById("saveProfileBtn");
const profileMessage = document.getElementById("profileMessage");
const profileLogoutBtn = document.getElementById("profileLogoutBtn");

let selectedPhotoDataURL = null;
let pendingRegisterData = null;

if (headerAvatar && !headerAvatar.src) headerAvatar.src = DEFAULT_AVATAR;
if (profilePreview && !profilePreview.src) profilePreview.src = DEFAULT_AVATAR;

const levelYearsMap = {
  "التعليم الثانوي": [
    "السنة الأولى ثانوي", "السنة الثانية ثانوي", "السنة الثالثة ثانوي"
  ],
  "البكالوريا": ["مراجعة البكالوريا"]
};

const DEFAULT_LEVEL = "التعليم الثانوي";
const DEFAULT_YEAR = "السنة الأولى ثانوي";

function normalizeAcademic(level, year, branch) {
  const validLevel = levelYearsMap[level] ? level : DEFAULT_LEVEL;
  const validYear = levelYearsMap[validLevel].includes(year) ? year : levelYearsMap[validLevel][0];
  const validBranch = branch || "";
  return { level: validLevel, year: validYear, branch: validBranch };
}

function chatYearFor(level, year) {
  if (level === "البكالوريا" || year === "السنة الثالثة ثانوي") return "السنة الثالثة ثانوي (BAC)";
  return year;
}

window.handleRegisterLevelChange = function () {
  const levelEl = document.getElementById("registerLevel");
  const yearEl = document.getElementById("registerYear");
  const branchWrap = document.getElementById("registerBranchWrapper");
  if (!levelEl || !yearEl) return;

  const lvl = levelEl.value;
  const years = levelYearsMap[lvl] || [];
  yearEl.innerHTML = years.map((y) => `<option value="${y}">${y}</option>`).join("");

  if (branchWrap) {
    branchWrap.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
  }
};

window.handleRegisterYearChange = function () {
  const levelEl = document.getElementById("registerLevel");
  const branchWrap = document.getElementById("registerBranchWrapper");
  if (!levelEl || !branchWrap) return;
  const lvl = levelEl.value;
  branchWrap.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
};

window.handleProfileLevelChange = function (selectedYear = "") {
  if (!profileLevelSelect || !profileYearSelect) return;
  const lvl = profileLevelSelect.value;
  const years = levelYearsMap[lvl] || [];
  profileYearSelect.innerHTML = years
    .map((y) => `<option value="${y}" ${y === selectedYear ? "selected" : ""}>${y}</option>`)
    .join("");

  if (profileBranchGroup) {
    profileBranchGroup.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
  }
};

window.handleProfileYearChange = function () {
  if (!profileLevelSelect || !profileBranchGroup) return;
  const lvl = profileLevelSelect.value;
  profileBranchGroup.style.display = (lvl === "التعليم الثانوي" || lvl === "البكالوريا") ? "block" : "none";
};

function showMessage(text) {
  if (authMessage) authMessage.textContent = text;
}

function enterAppScreen(user, customData) {
  let data = customData && typeof customData === "object" && Object.keys(customData).length ? customData : null;
  if (!data && user && user.uid) data = readProfileCache(user.uid);
  syncUserUI(user, data || {});
  const screenEl = document.getElementById("authScreen") || authScreen;
  if (screenEl) {
    screenEl.hidden = true;
    screenEl.style.setProperty("display", "none", "important");
  }
  const introEl = document.getElementById("nexoraIntroOverlay");
  if (introEl && introEl.parentNode) {
    introEl.remove();
  }
  showMessage("");
}

function showLoginScreen() {
  selectedPhotoDataURL = null;
  const introEl = document.getElementById("nexoraIntroOverlay");
  if (introEl && introEl.parentNode) {
    introEl.remove();
  }
  const screenEl = document.getElementById("authScreen") || authScreen;
  if (screenEl) {
    screenEl.hidden = false;
    screenEl.style.setProperty("display", "flex", "important");
  }
  if (typeof window.showAuthForm === "function") {
    window.showAuthForm("login");
  }
}

function errorText(error) {
  const code = error && error.code ? error.code : "";
  const errors = {
    "auth/email-already-in-use": "هذا البريد مسجل من قبل.",
    "auth/invalid-email": "البريد الإلكتروني غير صحيح.",
    "auth/weak-password": "كلمة المرور ضعيفة، استعمل 6 أحرف على الأقل.",
    "auth/invalid-credential": "البريد أو كلمة المرور غير صحيحة.",
    "auth/user-not-found": "لا يوجد حساب بهذا البريد الإلكتروني.",
    "auth/wrong-password": "كلمة المرور غير صحيحة.",
    "auth/too-many-requests": "محاولات كثيرة، انتظر قليلاً ثم أعد المحاولة.",
    "auth/popup-closed-by-user": "أغلقت نافذة Google قبل إكمال الدخول.",
    "auth/network-request-failed": "تحقق من اتصال الإنترنت.",
    "auth/unauthorized-domain": "هذا الدومين غير مضاف في Firebase (Authentication ثم Settings ثم Authorized domains).",
    "auth/operation-not-allowed": "تسجيل Google غير مفعّل في Firebase (Authentication ثم Sign-in method).",
    "auth/popup-blocked": "المتصفح حظر نافذة Google، جارٍ المحاولة بطريقة أخرى.",
    "auth/account-exists-with-different-credential": "هذا البريد مسجل بطريقة أخرى، ادخل بالبريد وكلمة المرور.",
    "auth/internal-error": "خطأ داخلي، أعد المحاولة بعد قليل."
  };
  return errors[code] || `حدث خطأ (${code || "غير معروف"})، حاول مرة أخرى.`;
}

window.showAuthForm = function (type) {
  const isLogin = type === "login";
  if (loginForm) loginForm.style.display = isLogin ? "block" : "none";
  if (registerForm) registerForm.style.display = isLogin ? "none" : "block";
  if (tabLogin) tabLogin.classList.toggle("active", isLogin);
  if (tabRegister) tabRegister.classList.toggle("active", !isLogin);
  showMessage("");
};

if (loginForm) {
  loginForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    showMessage("جارٍ تسجيل الدخول...");
    try {
      await persistenceReady;
      const email = document.getElementById("loginEmail").value.trim();
      const password = document.getElementById("loginPassword").value;
      const credential = await signInWithEmailAndPassword(auth, email, password);
      showMessage("تم تسجيل الدخول بنجاح");
      enterAppScreen(credential.user);
    } catch (error) {
      showMessage(errorText(error));
    }
  });
}

if (registerForm) {
  registerForm.addEventListener("submit", async function (event) {
    event.preventDefault();
    showMessage("جارٍ إنشاء حسابك...");
    try {
      await persistenceReady;
      const name = document.getElementById("registerName").value.trim() || "طالب NEXORA";
      const genderInput = document.querySelector('input[name="registerGender"]:checked');
      const gender = genderInput ? genderInput.value : "ذكر";
      const level = document.getElementById("registerLevel").value || DEFAULT_LEVEL;
      const year = document.getElementById("registerYear").value || DEFAULT_YEAR;
      const branchEl = document.getElementById("registerBranch");
      const branch = (level === "التعليم الثانوي" || level === "البكالوريا") && branchEl ? branchEl.value : "";
      const email = document.getElementById("registerEmail").value.trim();
      const password = document.getElementById("registerPassword").value;

      const registerData = { name, gender, level, year, branch };
      pendingRegisterData = registerData;
      const result = await createUserWithEmailAndPassword(auth, email, password);
      pendingRegisterData = null;

      writeProfileCache(result.user.uid, { ...registerData, email: result.user.email || email, photoURL: "", updatedAt: new Date().toISOString() });
      showMessage("تم إنشاء حسابك بنجاح");
      enterAppScreen(result.user, registerData);

      updateProfile(result.user, { displayName: name }).catch(() => {});
      setDoc(
        doc(firestoreDb, "users", result.user.uid),
        {
          name,
          gender,
          level,
          year,
          branch,
          email: result.user.email || email,
          updatedAt: new Date().toISOString()
        },
        { merge: true }
      ).catch(() => {});
    } catch (error) {
      pendingRegisterData = null;
      showMessage(errorText(error));
    }
  });
}

const REDIRECT_FALLBACK_CODES = [
  "auth/popup-blocked",
  "auth/operation-not-supported-in-this-environment",
  "auth/web-storage-unsupported"
];
if (googleButton) {
  googleButton.addEventListener("click", async function () {
    if (googleButton.disabled) return;
    googleButton.disabled = true;
    showMessage("جارٍ فتح حساب Google...");
    try {
      await persistenceReady;
      const result = await signInWithPopup(auth, googleProvider);
      enterAppScreen(result.user);
    } catch (error) {
      const code = error && error.code ? error.code : "";

      if (REDIRECT_FALLBACK_CODES.includes(code)) {
        try {
          showMessage("جارٍ التحويل إلى Google...");
          await signInWithRedirect(auth, googleProvider);
          return;
        } catch (redirectError) {
          showMessage(errorText(redirectError) + " [" + (redirectError.code || "") + "]");
        }
      } else if (code === "auth/popup-closed-by-user" || code === "auth/cancelled-popup-request") {
        await new Promise((r) => setTimeout(r, 2000));
        if (auth.currentUser) {
          enterAppScreen(auth.currentUser);
        } else {
          showMessage("لم يكتمل الدخول عبر Google. جرّب مرة أخرى، أو افتح الموقع في Chrome مباشرة. [" + code + "]");
        }
      } else {
        showMessage(errorText(error) + " [" + code + "]");
      }
    } finally {
      googleButton.disabled = false;
    }
  });
}

getRedirectResult(auth)
  .then((result) => {
    if (result && result.user) enterAppScreen(result.user);
  })
  .catch((error) => {
    showMessage(errorText(error));
  });

function syncUserUI(user, dbData) {
  dbData = dbData && typeof dbData === "object" ? dbData : {};
  const safeUser = user || {};
  const name = dbData.name || safeUser.displayName || "طالب NEXORA";
  const email = safeUser.email || "student@nexora.dz";
  const photo =
    (dbData.photoURL && dbData.photoURL.trim()) ||
    (safeUser.photoURL && safeUser.photoURL.trim()) ||
    DEFAULT_AVATAR;
  const gender = dbData.gender || "ذكر";
  const norm = normalizeAcademic(dbData.level, dbData.year, dbData.branch);
  const level = norm.level;
  const year = norm.year;
  const branch = norm.branch;
  window.nexoraCurrentUid = safeUser.uid || window.nexoraCurrentUid || "";
  const firstName = name.split(" ")[0] || "طالب";

  const welcomeWord = gender === "أنثى" ? "أهلاً بكِ يا" : "أهلاً بك يا";
  if (headerGreeting) headerGreeting.textContent = `${welcomeWord} ${firstName}`;
  if (headerAvatar) headerAvatar.src = photo;
  if (profilePreview) profilePreview.src = photo;
  if (profileDisplayName) profileDisplayName.textContent = name;
  if (profileDisplayEmail) profileDisplayEmail.textContent = email;
  if (profileNameInput) profileNameInput.value = name;

  if (profileGenderSelect) profileGenderSelect.value = gender;
  if (profileLevelSelect) {
    profileLevelSelect.value = level;
    window.handleProfileLevelChange(year);
  }
  if (profileBranchSelect && branch) profileBranchSelect.value = branch;

  const badgeGender = document.getElementById("badgeGender");
  const badgeYear = document.getElementById("badgeYear");
  const studentLevelBadge = document.getElementById("studentLevelBadge");
  if (badgeGender) badgeGender.textContent = gender;
  if (badgeYear) badgeYear.textContent = branch ? `${year} • ${branch}` : year;
  if (studentLevelBadge) studentLevelBadge.textContent = branch ? `${year} - ${branch}` : year;

  try {
    if (!dbData.level || !dbData.year) return;
    const academicKey = `${level}|${year}|${branch}`;
    const keyStore = "nexora_profile_room_key";
    if (localStorage.getItem(keyStore) !== academicKey || !localStorage.getItem("nexora_chat_room_v2")) {
      localStorage.setItem(keyStore, academicKey);
      localStorage.setItem(
        "nexora_chat_room_v2",
        JSON.stringify({ year: chatYearFor(level, year), branch: branch || "عام / جميع الشعب" })
      );
    }
  } catch (e) {}
}

const PROFILE_CACHE_PREFIX = "nexora_profile_";

function readProfileCache(uid) {
  try {
    const raw = localStorage.getItem(PROFILE_CACHE_PREFIX + uid);
    const parsed = raw ? JSON.parse(raw) : null;
    return parsed && typeof parsed === "object" ? parsed : null;
  } catch (e) {
    return null;
  }
}

function writeProfileCache(uid, data) {
  try {
    localStorage.setItem(PROFILE_CACHE_PREFIX + uid, JSON.stringify(data));
  } catch (e) {
    try {
      const lite = { ...data, photoURL: "" };
      localStorage.setItem(PROFILE_CACHE_PREFIX + uid, JSON.stringify(lite));
    } catch (e2) {}
  }
}

function resizeImageToDataURL(file, maxSize = 320, quality = 0.85) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error("read-failed"));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error("image-failed"));
      img.onload = () => {
        const sizes = [maxSize, 256, 200];
        const qualities = [quality, 0.72, 0.58];
        let bestDataUrl = "";
        for (const sz of sizes) {
          const ratio = Math.min(1, sz / Math.max(img.width, img.height));
          const w = Math.max(1, Math.round(img.width * ratio));
          const h = Math.max(1, Math.round(img.height * ratio));
          const canvas = document.createElement("canvas");
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext("2d");
          ctx.fillStyle = "#ffffff";
          ctx.fillRect(0, 0, w, h);
          ctx.drawImage(img, 0, 0, w, h);
          for (const q of qualities) {
            const out = canvas.toDataURL("image/jpeg", q);
            bestDataUrl = out;
            if (out.length <= 240000) {
              resolve(out);
              return;
            }
          }
        }
        if (bestDataUrl) resolve(bestDataUrl);
        else reject(new Error("empty-image"));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}

onAuthStateChanged(auth, async function (user) {
  if (user) {
    const cached = readProfileCache(user.uid) || {};
    const initialData = pendingRegisterData || {
      name: cached.name || user.displayName || "طالب NEXORA",
      gender: cached.gender,
      level: cached.level,
      year: cached.year,
      branch: cached.branch,
      photoURL: cached.photoURL
    };
    pendingRegisterData = null;
    window.nexoraCurrentUid = user.uid;

    enterAppScreen(user, initialData);

    try {
      const profileRef = doc(firestoreDb, "users", user.uid);
      const profileSnap = await withTimeout(getDoc(profileRef), 4500, null);
      const remote = profileSnap && typeof profileSnap.exists === "function" && profileSnap.exists()
        ? (profileSnap.data() || {})
        : {};
      const localNewer =
        cached.updatedAt && (!remote.updatedAt || cached.updatedAt > remote.updatedAt);
      const userData = localNewer ? { ...remote, ...cached } : remote;

      const merged = {
        name: userData.name || initialData.name || "طالب NEXORA",
        gender: userData.gender || initialData.gender || "ذكر",
        level: userData.level || initialData.level || DEFAULT_LEVEL,
        year: userData.year || initialData.year || DEFAULT_YEAR,
        branch: userData.branch || initialData.branch || "",
        photoURL: userData.photoURL || cached.photoURL || initialData.photoURL || user.photoURL || ""
      };

      const updatedAt = localNewer ? cached.updatedAt : (remote.updatedAt || new Date().toISOString());

      writeProfileCache(user.uid, { ...merged, updatedAt });
      syncUserUI(user, merged);

      withTimeout(
        setDoc(
          profileRef,
          {
            ...merged,
            email: user.email || "",
            updatedAt
          },
          { merge: true }
        ),
        4500,
        null
      ).catch(() => {});
    } catch (error) {
      console.error("ملاحظة مزامنة البيانات:", error);
    }
  } else {
    resetUserUI();
    showLoginScreen();
  }
});

if (profilePhotoInput) {
  profilePhotoInput.addEventListener("change", async function () {
    const file = this.files && this.files[0];
    if (!file) return;
    if (!file.type || !file.type.startsWith("image/")) {
      if (profileMessage) profileMessage.textContent = "اختر ملف صورة صحيح.";
      this.value = "";
      return;
    }
    if (file.size > 8 * 1024 * 1024) {
      if (profileMessage) profileMessage.textContent = "حجم الصورة كبير جداً، اختر صورة أصغر.";
      this.value = "";
      return;
    }
    try {
      selectedPhotoDataURL = await resizeImageToDataURL(file);
      if (profilePreview) profilePreview.src = selectedPhotoDataURL;
      if (headerAvatar) headerAvatar.src = selectedPhotoDataURL;
      if (profileMessage) profileMessage.textContent = "اضغط على حفظ التعديلات لتثبيت الصورة.";
    } catch (e) {
      selectedPhotoDataURL = null;
      if (profileMessage) profileMessage.textContent = "تعذر قراءة الصورة، جرّب صورة أخرى.";
    }
  });
}

if (saveProfileBtn) {
  saveProfileBtn.addEventListener("click", async function () {
    const user = auth.currentUser;
    if (!user) return;
    const newName = profileNameInput ? profileNameInput.value.trim() : "";
    if (!newName) {
      if (profileMessage) profileMessage.textContent = "اكتب اسمك الكامل أولاً.";
      return;
    }

    const gender = profileGenderSelect ? profileGenderSelect.value : "ذكر";
    const level = profileLevelSelect ? profileLevelSelect.value : DEFAULT_LEVEL;
    const year = profileYearSelect ? profileYearSelect.value : DEFAULT_YEAR;
    const branch = (level === "التعليم الثانوي" || level === "البكالوريا") && profileBranchSelect
      ? profileBranchSelect.value
      : "";

    saveProfileBtn.disabled = true;
    if (profileMessage) profileMessage.textContent = "جارٍ حفظ التعديلات...";

    const previous = readProfileCache(user.uid) || {};
    const currentPreviewSrc = (profilePreview && profilePreview.src && !profilePreview.src.startsWith("data:image/svg+xml"))
      ? profilePreview.src
      : "";
    const finalPhoto = selectedPhotoDataURL || previous.photoURL || currentPreviewSrc || user.photoURL || "";

    const updatedPayload = {
      name: newName,
      gender,
      level,
      year,
      branch,
      email: user.email || "",
      photoURL: finalPhoto,
      updatedAt: new Date().toISOString()
    };

    writeProfileCache(user.uid, updatedPayload);
    syncUserUI(user, { ...updatedPayload, photoURL: finalPhoto || DEFAULT_AVATAR });
    selectedPhotoDataURL = null;
    if (profilePhotoInput) profilePhotoInput.value = "";

    updateProfile(user, { displayName: newName }).catch(() => {});

    try {
      await setDoc(doc(firestoreDb, "users", user.uid), updatedPayload, { merge: true });
      if (profileMessage) profileMessage.textContent = "تم حفظ التعديلات بنجاح";
    } catch (error) {
      const code = error && error.code ? error.code : "";
      if (profileMessage) {
        profileMessage.textContent =
          "حُفظت على هذا الجهاز فقط، تعذر الحفظ على السحابة [" + code + "]";
      }
      console.error("خطأ حفظ الملف الشخصي:", error);
    } finally {
      saveProfileBtn.disabled = false;
    }
  });
}

function resetUserUI() {
  window.nexoraCurrentUid = "";
  if (headerGreeting) headerGreeting.textContent = "أهلاً بك يا طالب";
  if (headerAvatar) headerAvatar.src = DEFAULT_AVATAR;
  if (profilePreview) profilePreview.src = DEFAULT_AVATAR;
  if (profileDisplayName) profileDisplayName.textContent = "طالب NEXORA";
  if (profileDisplayEmail) profileDisplayEmail.textContent = "student@nexora.dz";
  if (profileNameInput) profileNameInput.value = "";
  try {
    localStorage.removeItem("nexora_chat_room_v2");
    localStorage.removeItem("nexora_profile_room_key");
  } catch (e) {}
}

if (profileLogoutBtn) {
  profileLogoutBtn.addEventListener("click", async function () {
    profileLogoutBtn.disabled = true;
    try {
      await signOut(auth);
    } catch (error) {
      console.error("خطأ تسجيل الخروج:", error);
    }
    resetUserUI();
    showLoginScreen();
    if (typeof window.closeToolModal === "function") window.closeToolModal();
    if (typeof window.switchTab === "function") window.switchTab("home");
    profileLogoutBtn.disabled = false;
    setTimeout(() => window.location.reload(), 150);
  });
}

window.nexoraListenRoomMessages = function (roomId, onUpdate) {
  if (!rtdb || !roomId || typeof onUpdate !== "function") return () => {};
  const roomRef = query(ref(rtdb, `study_rooms/${roomId}/messages`), limitToLast(60));

  return onValue(roomRef, (snapshot) => {
    const data = snapshot.val();
    if (!data || typeof data !== "object") {
      onUpdate([]);
      return;
    }

    const items = Object.entries(data).map(([id, msg]) => ({
      id,
      senderName: (msg && msg.senderName) || "طالب NEXORA",
      senderUid: (msg && msg.senderUid) || "",
      text: (msg && msg.text) || "",
      timeLabel: (msg && msg.timeLabel) || ""
    }));

    onUpdate(items);
  });
};

window.nexoraSendRoomMessage = async function (roomId, messageObj) {
  if (!rtdb || !roomId || !messageObj || typeof messageObj !== "object") return;
  const cleanText = String(messageObj.text || "").trim();
  if (!cleanText) return;

  const roomRef = ref(rtdb, `study_rooms/${roomId}/messages`);

  await push(roomRef, {
    senderName: String(messageObj.senderName || "طالب NEXORA").trim() || "طالب NEXORA",
    senderUid: String(messageObj.senderUid || ""),
    text: cleanText,
    year: String(messageObj.year || ""),
    branch: String(messageObj.branch || ""),
    timeLabel: String(messageObj.timeLabel || ""),
    createdAt: serverTimestamp()
  });
};

window.NEXORAAuth = {
  auth,
  firestoreDb,
  rtdb,
  logout() {
    return signOut(auth);
  }
};
