import { initializeApp } from "firebase/app";
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import {  toast } from 'react-toastify';


const firebaseConfig = {
  apiKey: "AIzaSyAnCuEZIqX1bLJEd3QQ1icV84RVK3R20Kc",
  authDomain: "netflix-clone-2099f.firebaseapp.com",
  projectId: "netflix-clone-2099f",
  storageBucket: "netflix-clone-2099f.firebasestorage.app",
  messagingSenderId: "231645162716",
  appId: "1:231645162716:web:ace9614f873ab77ce91819"
};

const app = initializeApp(firebaseConfig);
const auth=getAuth(app);
const db=getFirestore(app);

const signUp =async(name,email,password)=>{
    try{
        const res=await createUserWithEmailAndPassword(auth,email,password);
        const user=res.user;
        await addDoc(collection(db,"users"),{
            uid:user.uid,
            name,
            authProvider:"local",
            email

        });


    }
    catch(error){
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}
const signIn =async(email,password)=>{
    try{
        await signInWithEmailAndPassword(auth,email,password);     
    }
    catch(error){
        console.log(error)
        toast.error(error.code.split('/')[1].split('-').join(" "))
    }
}
const logout=()=>{
    signOut(auth)
}

export {auth,db,signIn,signUp,logout}