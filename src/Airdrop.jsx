
import { useWallet } from "@solana/wallet-adapter-react";
import { useConnection } from "@solana/wallet-adapter-react";
import { LAMPORTS_PER_SOL } from "@solana/web3.js";
import { useState } from "react";

export function Airdrop() {
  const wallet = useWallet();
  const { connection } = useConnection();
  const [loading, setLoading] = useState(false);

  async function requestAirdrop() {
    if (!wallet.connected) {
      alert("Please connect your wallet first.");
      return;
    }

    let amount = document.getElementById("amount").value;
    if (!amount || isNaN(amount)) {
      alert("Enter a valid number.");
      return;
    }

    try {
      setLoading(true);
      const signature = await connection.requestAirdrop(
        wallet.publicKey,
        amount * LAMPORTS_PER_SOL
      );
      await connection.confirmTransaction(signature, "confirmed");
      alert(`✅ Airdropped ${amount} SOL to ${wallet.publicKey.toBase58()}`);
    } catch (error) {
      alert("❌ Airdrop failed: " + error.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div >
      <input
        id="amount"
        type="number"
        min="0.1"
        step="0.1"
        placeholder="Amount (SOL)"
       
      /> 
      <button
        onClick={requestAirdrop}
        disabled={loading}
        
      >
        {loading ? "Requesting..." : "Request Airdrop"}
      </button>
    </div>
  );
}
