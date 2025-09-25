// import React, { FC, useMemo } from 'react';
// import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
// import { WalletAdapterNetwork } from '@solana/wallet-adapter-base';
// import { UnsafeBurnerWalletAdapter } from '@solana/wallet-adapter-wallets';
// import {
//     WalletModalProvider,
//     WalletDisconnectButton,
//     WalletMultiButton
// } from '@solana/wallet-adapter-react-ui';


// import {Airdrop} from "./Airdrop"
// // Default styles that can be overridden by your app
// import '@solana/wallet-adapter-react-ui/styles.css';

// import { useState } from 'react'

// import './App.css'

// function App() {


//   return (
//     <>
//        <ConnectionProvider endpoint={"https://solana-devnet.g.alchemy.com/v2/mYxChysHbTy4ZnR533sHeoDmeB8IBnT_"}>
//             <WalletProvider wallets={[]} autoConnect>
//                 <WalletModalProvider>
//                     <WalletMultiButton />
//                     <WalletDisconnectButton />
//                    <div>
//                    <Airdrop></Airdrop>
//                    </div>
//                 </WalletModalProvider>
//             </WalletProvider>
//         </ConnectionProvider>
//     </>
//   )
// }

// export default App



import React from 'react';
import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';
import { WalletModalProvider, WalletDisconnectButton, WalletMultiButton } from '@solana/wallet-adapter-react-ui';

import { Airdrop } from "./Airdrop";
import '@solana/wallet-adapter-react-ui/styles.css';
import './App.css';

function App() {
  return (
    <div>
      <ConnectionProvider endpoint={"https://solana-devnet.g.alchemy.com/v2/mYxChysHbTy4ZnR533sHeoDmeB8IBnT_"}>
        <WalletProvider wallets={[]} autoConnect>
          <WalletModalProvider>
            
                      <div style={{
        position: "absolute",
        top: "1rem",
        right: "1rem",
        display: "flex",
        gap: "0.5rem"
      }}>
        <WalletMultiButton />
        <WalletDisconnectButton />
      </div>

            {/* Centered faucet card */}
            <div >
              <div >
                <h1 >Solana Devnet Faucet</h1>
                <p >Request free SOL by entering an amount below.</p>
                <Airdrop />
              </div>
            </div>

          </WalletModalProvider>
        </WalletProvider>
      </ConnectionProvider>
    </div>
  );
}

export default App;
