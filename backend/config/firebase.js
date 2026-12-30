import admin from "firebase-admin";

if (!admin.apps.length) {
  admin.initializeApp({
    credential: admin.credential.applicationDefault(),
    databaseURL: "https://vindhya-network-default-rtdb.asia-southeast1.firebasedatabase.app"
  });
}

export const auth = admin.auth();
export const database = admin.database();
export default admin;
