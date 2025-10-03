import { useState } from "react";
import { Button } from "./components/ui/button";
import { ChevronDown, ChevronUp, Copy } from "lucide-react";
import { generateMnemonic } from "bip39";
import { mnemonicToSeedSync } from "bip39";
import nacl from "tweetnacl";
import { derivePath } from "ed25519-hd-key";
import { Keypair } from "@solana/web3.js";

export function Hero() {
  const [created, setCreated] = useState(false);
  const [hidden, setHidden] = useState(true);
  const [phrases, setPhrases] = useState<string[]>([]);
  const [wallets, setWallets] = useState<{ public: string; private: string }[]>(
    []
  );
  const [mnumonicSeed, setMnumonicSeed] = useState<Buffer>(Buffer.from([]));

  function generateWallet() {
    const mnemonic = generateMnemonic();
    const seed = mnemonicToSeedSync(mnemonic);
    setPhrases(mnemonic.split(" "));
    setMnumonicSeed(seed);
    const path = `m/44'/501'/1'/0'`; // solana derivation path
    const derivedSeed = derivePath(path, seed.toString("hex")).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    const privateKey = Buffer.from(secret).toString("hex");
    const publicKey = Keypair.fromSecretKey(secret).publicKey.toBase58();
    setWallets([{ public: publicKey, private: privateKey }]);
  }

  function addWallet() {
    const path = `m/44'/501'/${wallets.length}'/0'`; // solana derivation path
    const derivedSeed = derivePath(path, mnumonicSeed.toString("hex")).key;
    const secret = nacl.sign.keyPair.fromSeed(derivedSeed).secretKey;
    const privateKey = Buffer.from(secret).toString("hex");
    const publicKey = Keypair.fromSecretKey(secret).publicKey.toBase58();
    setWallets([...wallets, { public: publicKey, private: privateKey }]);
  }

  return (
    <div className="flex flex-col gap-10">
      <div className="border border-white/20 rounded-md p-8">
        <div className="text-4xl font-semibold">
          {created ? "Your Secret Phrase" : "Secret Recovery Phrase"}
        </div>
        {created && (
          <div>
            <div className="mt-4 flex items-center gap-2">
              <div className="text-lg font-medium text-red-900">
                Save the phrase in your local
              </div>
              <div onClick={() => setHidden(!hidden)}>
                {hidden ? (
                  <ChevronDown className="text-muted-foreground cursor-pointer" />
                ) : (
                  <ChevronUp className="text-muted-foreground cursor-pointer" />
                )}
              </div>
            </div>
            {!hidden && (
              <div className="mt-8 grid grid-cols-4 gap-4">
                {phrases.map((phrase, index) => (
                  <Button
                    key={index}
                    variant="secondary"
                    className="w-full h-12"
                  >
                    {phrase}
                  </Button>
                ))}
              </div>
            )}
          </div>
        )}
      </div>
      {created ? (
        <div>
          <div className="flex items-center justify-between">
            <div className="text-4xl font-semibold my-16">Wallets</div>
            <Button onClick={addWallet}>Add Wallet</Button>
          </div>
          <div className=" flex flex-col gap-8">
            {wallets.map((wallet, index) => (
              <div
                key={index}
                className="flex flex-col gap-4 border border-white/20 rounded-md p-8"
              >
                <div className="text-2xl">Wallet {index + 1}</div>
                <div className="border bg-muted rounded-md">
                  <div className="flex flex-col gap-4 p-4">
                    <div className="text-xl font-medium">Public Key</div>
                    <Button
                      variant={"outline"}
                      className="w-full justify-between cursor-pointer"
                    >
                      <div>{wallet.public}</div>
                      <Copy />
                    </Button>
                  </div>
                  <div className="flex flex-col gap-4 p-4">
                    <div className="text-xl font-medium">Private Key</div>
                    <Button
                      variant={"outline"}
                      className="w-full justify-start"
                    >
                      <div>{wallet.private}</div>
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        // <div className="flex gap-4 w-full">
        //   {/* <Input
        //     type="text"
        //     placeholder="Enter secret recovery phrase (or leave blank to generate new)"
        //     className="flex-1"
        //   /> */}
        // </div>
        <Button
          onClick={() => {
            if (!created) {
              generateWallet();
              setCreated(true);
            }
          }}
          className="w-full"
        >
          Generate Wallet
        </Button>
      )}
      <div></div>
    </div>
  );
}
