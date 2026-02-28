import * as secp from "@noble/secp256k1";
import { sha256 } from "@noble/hashes/sha2.js";
import { ripemd160 } from "@noble/hashes/legacy.js";
import { base58 } from "@scure/base";

const privateKey = secp.utils.randomSecretKey();


const publicKey = secp.getPublicKey(privateKey, true);
console.log("private key:", privateKey.toString("hex"));
console.log("public key:", publicKey.toString("hex"));
const pubkeysha = sha256(publicKey);
const pubkeyhash = ripemd160(pubkeysha);
console.log(pubkeysha);
console.log(pubkeyhash);

const versioned = new Uint8Array(1 + pubkeyhash.length);
versioned[0] = 0x00;
versioned.set(pubkeyhash, 1);
console.log(versioned);

let checksumFull = sha256(sha256(versioned));
console.log(checksumFull);
checksumFull = checksumFull.slice(0, 4);

const finalBytes = new Uint8Array(versioned.length + 4);
finalBytes.set(versioned);
finalBytes.set(checksumFull, versioned.length);

const address = base58.encode(finalBytes);

console.log("BItcoin Address:", address);


const message = new TextEncoder().encode("Hello Bitcoin");

const messageHash = sha256(message);
console.log(messageHash);

const signature = await secp.signAsync(messageHash, privateKey);
console.log(signature);

const isValid = await secp.verifyAsync(signature, messageHash, publicKey);

console.log(isValid);