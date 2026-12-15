import {firebaseConfig} from './config.js';
const status=document.getElementById('status'),login=document.getElementById('login');
if(!firebaseConfig.apiKey){login.onclick=()=>alert('config.js에 Firebase 웹 앱 설정을 입력하면 공동 편집을 사용할 수 있습니다.');}else try{
const {initializeApp}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-app.js');
const {getAuth,GoogleAuthProvider,signInWithPopup,onAuthStateChanged,signOut}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-auth.js');
const {getFirestore,doc,onSnapshot,setDoc}=await import('https://www.gstatic.com/firebasejs/11.10.0/firebase-firestore.js');
const app=initializeApp(firebaseConfig),auth=getAuth(app),db=getFirestore(app),ref=doc(db,'trips','tokyo2027');let stop,ready=false;
login.onclick=async()=>{try{if(auth.currentUser)await signOut(auth);else await signInWithPopup(auth,new GoogleAuthProvider())}catch(e){status.textContent=e.message}};
onAuthStateChanged(auth,u=>{stop?.();ready=false;window.cloudSave=undefined;login.textContent=u?'로그아웃':'Google 로그인';status.textContent=u?'공유 데이터 확인 중':'기기 저장 모드';if(!u)return;stop=onSnapshot(ref,snap=>{if(snap.exists()){const payload=snap.data().payload;if(payload!==JSON.stringify(s)){s=JSON.parse(payload);localStorage.setItem('tokyo2027',payload);render()}}ready=true;status.textContent='공동 저장 연결됨';window.cloudSave=async()=>{if(!ready)return;let payload=JSON.stringify(s);if(new TextEncoder().encode(payload).length>850000){status.textContent='공유 용량 초과: 사진을 줄여주세요';return}try{await setDoc(ref,{payload});status.textContent='공동 저장 완료'}catch(e){status.textContent='공유 저장 실패: '+e.message}}},e=>{status.textContent='공유 접근 실패: '+e.message})});
}catch(e){status.textContent='Firebase 연결 실패: '+e.message}
