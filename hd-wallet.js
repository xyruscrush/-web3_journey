import * as bip39 from "bip39";
import * as bip32 from "bip32";
import * as ecc from "tiny-secp256k1";

const BIP32 = bip32.BIP32Factory(ecc);

const memonic = bip39.generateMnemonic();

const seed = await bip39.mnemonicToSeed(memonic);


const root = BIP32.fromSeed(seed);


const path = "m/44'/0'/0'/0/0";
const child = root.derivePath(path);

console.log(Buffer.from(child.privateKey).toString("hex"));
console.log(Buffer.from(child.publicKey).toString("hex"));
