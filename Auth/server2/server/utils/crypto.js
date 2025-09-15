import crypto from "crypto";

const algorithm = "aes-256-cbc";
const key = crypto.createHash("sha256")
    .update(String(process.env.AUTH_SECRET_KEY))
    .digest("base64")
    .substring(0, 32);

export function encrypt(text) {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(algorithm, key, iv);
    let encrypted = cipher.update(text, "utf8", "hex");
    encrypted += cipher.final("hex");
    return { iv: iv.toString("hex"), content: encrypted };
}

export function decrypt(encrypted) {
    const decipher = crypto.createDecipheriv(
        algorithm,
        key,
        Buffer.from(encrypted.iv, "hex")
    );
    let decrypted = decipher.update(encrypted.content, "hex", "utf8");
    decrypted += decipher.final("utf8");
    return decrypted;
}



