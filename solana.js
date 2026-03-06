import { Keypair } from "@solana/web3.js";
import nacl from "tweetnacl";

const key = Keypair.generate();

console.log("Private Key (hex):",
    Buffer.from(key.secretKey).toString("hex")
);
console.log("Public Key (base58):",
    key.publicKey.toBase58()
);

const message = new TextEncoder().encode("hello");

const signature = nacl.sign.detached(
    message,
    key.secretKey
);

const isValid = nacl.sign.detached.verify(
    message,
    signature,
    key.publicKey.toBytes()
);

console.log("Signature valid:", isValid);