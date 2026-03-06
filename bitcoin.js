import * as secp from "@noble/secp256k1";
import { sha256 } from "@noble/hashes/sha2.js";
import { ripemd160 } from "@noble/hashes/legacy.js";
import { base58 } from "@scure/base";

const privateKey = secp.utils.randomSecretKey();


const publicKey = secp.getPublicKey(privateKey);

const hex_privateKey = Buffer.from(privateKey).toString('hex');

const hex_publicKey = Buffer.from(publicKey).toString('hex');

const revisioneHash = ripemd160(sha256(publicKey));



const finalHash = new Uint8Array(revisioneHash.length + 1);
finalHash[0] = 0;
finalHash.set(revisioneHash, 1);

const checksum = sha256(sha256(finalHash));

const publiAddress = new Uint8Array(finalHash.length + 4);
publiAddress.set(finalHash);
publiAddress.set(checksum.slice(0, 4), finalHash.length);
let final_public = base58.encode(publiAddress);
console.log("Private Key: ", Buffer.from(privateKey).toString('hex'));
console.log("Public Key: ", Buffer.from(publicKey).toString('hex'));
console.log("Public Address: ", final_public);

const message = new TextEncoder().encode("hello");
const signature = await secp.signAsync(message, privateKey);

const isValid = await secp.verifyAsync(signature, message, publicKey);
console.log(isValid);