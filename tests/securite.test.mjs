import test from "node:test";import assert from "node:assert/strict";import { createHmac } from "node:crypto";
import { signatureValide,autorise,suspect } from "../lib/securite.ts";
test("signature",()=>{const s=createHmac("sha256","k").update("1000.{}").digest("hex");
 assert.ok(signatureValide("{}",s,"1000","k",1000));assert.ok(!signatureValide("{ }",s,"1000","k",1000));
 assert.ok(!signatureValide("{}",s,"1000","k",2000));assert.ok(!signatureValide("{}","x","1000","k",1000))});
test("limite",()=>{assert.ok(autorise("a",1,1000,0));assert.ok(!autorise("a",1,1000,1));assert.ok(autorise("a",1,1000,2000))});
test("spam",()=>{assert.ok(suspect("envoie moi de l'argent"));assert.ok(!suspect("Bonjour, ça va ?"))});
