"use strict";

const { Firestore, FieldValue } = require("@google-cloud/firestore");
const functions = require("@google-cloud/functions-framework");

const db = new Firestore();
const collectionName = process.env.RESULTS_COLLECTION || "results";

functions.cloudEvent("writeResult", async (cloudEvent) => {
  const message = cloudEvent.data && cloudEvent.data.message;
  if (!message || !message.data) {
    console.error(JSON.stringify({ severity: "ERROR", message: "missing_pubsub_payload" }));
    return;
  }

  const decoded = Buffer.from(message.data, "base64").toString("utf8");
  let payload;
  try {
    payload = JSON.parse(decoded);
  } catch (error) {
    console.error(
      JSON.stringify({
        severity: "ERROR",
        message: "invalid_json_payload",
        error: error.message,
      })
    );
    throw error;
  }

  const doc = {
    operation: String(payload.operation || ""),
    a: Number(payload.a),
    b: Number(payload.b),
    result: Number(payload.result),
    user: String(payload.user || "anonymous"),
    path: String(payload.path || ""),
    status: Number(payload.status || 0),
    publishedAt: payload.publishedAt || null,
    messageId: cloudEvent.id || message.messageId || null,
    createdAt: FieldValue.serverTimestamp(),
  };

  const ref = await db.collection(collectionName).add(doc);
  console.log(
    JSON.stringify({
      severity: "INFO",
      message: "result_persisted",
      docId: ref.id,
      operation: doc.operation,
      user: doc.user,
      result: doc.result,
    })
  );
});
