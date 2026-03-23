import admin from "firebase-admin";

let firebaseInitialized = false;

const initFirebase = () => {
  if (firebaseInitialized) return;

  if (!process.env.FIREBASE_PROJECT_ID) {
    console.warn("Firebase not configured. Skipping Firebase initialization.");
    return;
  }

  try {
    const serviceAccount = {
      project_id: process.env.FIREBASE_PROJECT_ID,
      client_email: process.env.FIREBASE_CLIENT_EMAIL,
      private_key: process.env.FIREBASE_PRIVATE_KEY?.replace(/\\n/g, "\n"),
    };

    admin.initializeApp({
      credential: admin.credential.cert(serviceAccount),
      databaseURL: process.env.FIREBASE_DATABASE_URL,
    });

    firebaseInitialized = true;
    console.log("Firebase initialized");
  } catch (error) {
    console.error("Failed to initialize Firebase:", error.message);
  }
};

export const syncOrderToFirebase = async (order) => {
  try {
    initFirebase();
    if (!firebaseInitialized) return;

    const db = admin.firestore();
    await db.collection("orders").doc(order._id.toString()).set({
      user: order.user.toString(),
      totalPrice: order.totalPrice,
      status: order.status,
      createdAt: order.createdAt,
      items: order.items.map((item) => ({
        product: item.product.toString(),
        quantity: item.quantity,
        price: item.price,
      })),
    });
  } catch (error) {
    console.error("Failed to sync order to Firebase:", error.message);
  }
};

