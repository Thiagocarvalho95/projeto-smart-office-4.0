"use client";
export function isLoggedIn(){if(typeof window==="undefined")return false;try{const raw=localStorage.getItem("so40:user");return !!raw;}catch{return false;}}
export function getUser(){if(typeof window==="undefined")return null;try{const raw=localStorage.getItem("so40:user");return raw?JSON.parse(raw):null;}catch{return null;}}
export function loginUser(email,nome=""){if(typeof window==="undefined")return;localStorage.setItem("so40:user",JSON.stringify({email,nome,ts:Date.now()}));}
export function logoutUser(){if(typeof window==="undefined")return;localStorage.removeItem("so40:user");}
export function requireClientAuth(){return getUser();}
