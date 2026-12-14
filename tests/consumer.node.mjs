import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// 测试实际 tarball，避免源码导入掩盖打包入口或扩展名漂移。
test("Magpie can load the declared ESM agent and connect a model", async () => {
  const root = new URL("../artifacts/package/", import.meta.url);
  const pkg = JSON.parse(await readFile(new URL("package.json", root), "utf8"));
  assert.equal(pkg.magpie.agent, "./dist/index.js");
  const { agent, connect } = await import(new URL(pkg.magpie.agent, root));
  assert.equal(agent.id, "tengen");
  assert.deepEqual(connect()["providers.magpie"].models, []);
  const provider = connect({ models: [{ id: "test", images: true }] })["providers.magpie"];
  assert.equal(provider.source, "magpie");
  assert.deepEqual(provider.models[0].input, ["text", "image"]);
  await readFile(new URL("dist/index.d.ts", root));
});
