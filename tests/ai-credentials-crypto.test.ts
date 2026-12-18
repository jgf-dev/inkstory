import { afterEach, describe, expect, it } from "vite-plus/test";
import {
  ByokCryptoError,
  decryptSecret,
  encryptSecret,
  keyHintFrom,
  loadEncryptionKey,
} from "../src/lib/ai/credentials/crypto";

const TEST_KEY_B64 = Buffer.alloc(32, 7).toString("base64");

describe("BYOK crypto (STO-1178) @S17d0afda", () => {
  const prev = process.env.BYOK_ENCRYPTION_KEY;

  afterEach(() => {
    if (prev === undefined) delete process.env.BYOK_ENCRYPTION_KEY;
    else process.env.BYOK_ENCRYPTION_KEY = prev;
  });

  it("encrypt → decrypt roundtrip @T504cfeb6", () => {
    process.env.BYOK_ENCRYPTION_KEY = TEST_KEY_B64;
    const plaintext = "sk-or-v1-test-secret-key-abcdef";
    const enc = encryptSecret(plaintext);
    expect(enc.ciphertext.byteLength).toBeGreaterThan(0);
    expect(enc.iv.byteLength).toBe(12);
    expect(enc.authTag.byteLength).toBe(16);
    // Ciphertext must not equal plaintext bytes
    expect(Buffer.from(enc.ciphertext).toString("utf8")).not.toContain("sk-or-v1");
    const out = decryptSecret(enc);
    expect(out).toBe(plaintext);
  });

  it("roundtrip works with an explicit key argument (no env) @T1fd97f5b", () => {
    const key = Buffer.alloc(32, 9);
    const enc = encryptSecret("hello-world-key", key);
    expect(decryptSecret(enc, key)).toBe("hello-world-key");
  });

  it("rejects tampered ciphertext @Td645d1c0", () => {
    process.env.BYOK_ENCRYPTION_KEY = TEST_KEY_B64;
    const enc = encryptSecret("sk-test-1234");
    const tampered = {
      ...enc,
      ciphertext: Uint8Array.from(enc.ciphertext.map((b, i) => (i === 0 ? b ^ 0xff : b))),
    };
    expect(() => decryptSecret(tampered)).toThrow(ByokCryptoError);
  });

  it("loadEncryptionKey validates length and presence @T44776ecc", () => {
    delete process.env.BYOK_ENCRYPTION_KEY;
    expect(() => loadEncryptionKey()).toThrow(ByokCryptoError);
    expect(() => loadEncryptionKey(Buffer.alloc(16).toString("base64"))).toThrow(ByokCryptoError);
    expect(loadEncryptionKey(TEST_KEY_B64)).toHaveLength(32);
  });

  it("loadEncryptionKey rejects malformed base64 with KEY_INVALID @T0467981e", () => {
    const cases = [
      "not-valid-base64!!!",
      "====",
      "abc", // wrong length / padding
      Buffer.alloc(32, 1).toString("base64").slice(0, -1), // truncated
    ];
    for (const bad of cases) {
      try {
        loadEncryptionKey(bad);
        throw new Error(`expected KEY_INVALID for ${JSON.stringify(bad)}`);
      } catch (err) {
        expect(err).toBeInstanceOf(ByokCryptoError);
        expect((err as ByokCryptoError).code).toBe("KEY_INVALID");
      }
    }
  });

  it("keyHintFrom returns last 4 chars and handles edge cases @Tb1ad6c5b", () => {
    expect(keyHintFrom("sk-abcdefgh")).toBe("efgh");
    expect(keyHintFrom("  ab  ")).toBe("ab");
    expect(keyHintFrom("")).toBeNull();
    expect(keyHintFrom("    ")).toBeNull();
  });
});
