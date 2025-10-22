import { network } from "hardhat";
import CounterModule from "../ignition/modules/Counter.js";

async function main() {
  const connection = await network.connect({
    network: "hardhatNode",
  });
  console.log("Network config: ", connection.networkConfig);
  const { counter } = await connection.ignition.deploy(CounterModule);

  // or `counter.getAddress()` if you're using Ethers.js
  const address = await counter.getAddress();
  console.log(`Counter deployed to: ${address}`);
}

main().catch(console.error);
