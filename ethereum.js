import * as secp from "@noble/secp256k1";
import { keccak_256 } from "@noble/hashes/sha3.js";
const privateKey = secp.utils.randomSecretKey();


const publicKey = secp.getPublicKey(privateKey);


const final_public_key = publicKey.slice(1);

const hash = keccak_256(final_public_key);

const address = hash.slice(-20);

console.log(Buffer.from(address).toString('hex'));

const message = new TextEncoder().encode("hello");
const messageHash = keccak_256(message);
const signature = await secp.signAsync(messageHash, privateKey);
console.log(signature);

const isValid = await secp.verifyAsync(signature, messageHash, publicKey);
console.log(isValid);


