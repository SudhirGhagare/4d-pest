import { addDoc, collection, getFirestore, serverTimestamp } from "firebase/firestore";
import { getFirebaseApp } from "./firebaseApp.js";

function getDb() {
  return getFirestore(getFirebaseApp());
}

export async function submitInquiry(inquiry) {
  const messageText = [
    "New website inquiry",
    "",
    `Name: ${inquiry.name}`,
    `Company: ${inquiry.company || "Not provided"}`,
    `Phone: ${inquiry.phone}`,
    `Email: ${inquiry.email}`,
    `Location: ${inquiry.location || "Not provided"}`,
    `Service location type: ${inquiry.serviceType || "Not provided"}`,
    "",
    "Message:",
    inquiry.message,
  ].join("\n");

  await addDoc(collection(getDb(), "mail"), {
    to: "4dpestcontrolservices@gmail.com",
    message: {
      subject: "Website inquiry",
      text: messageText,
    },
    inquiry,
    createdAt: serverTimestamp(),
  });
}
