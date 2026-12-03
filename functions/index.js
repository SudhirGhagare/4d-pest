import { onDocumentUpdated } from "firebase-functions/v2/firestore";

export const deleteDeliveredMail = onDocumentUpdated(
  {
    document: "mail/{mailId}",
    region: "asia-south2",
    retry: true,
  },
  async (event) => {
    const mailDocument = event.data.after;

    if (mailDocument.get("delivery.state") !== "SUCCESS") {
      return;
    }

    await mailDocument.ref.delete();
  },
);
