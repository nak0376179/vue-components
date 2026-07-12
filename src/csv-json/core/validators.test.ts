import { describe, expect, it } from "vitest"
import {
  combine,
  email,
  hankaku,
  hiragana,
  numeric,
  oneOf,
  pattern,
  zenkaku,
  zenkakuKatakana,
} from "./validators"

describe("バリデータ・ビルダー", () => {
  it("zenkaku は全角のみ通す（半角英数字・記号・半角カナは弾く）", () => {
    const v = zenkaku()
    expect(v("開発部")).toBeNull()
    expect(v("山田太郎")).toBeNull()
    expect(v("Dev")).toBe("全角で入力してください")
    expect(v("開発1")).toBe("全角で入力してください") // 半角数字
    expect(v("ﾃｽﾄ")).toBe("全角で入力してください") // 半角カナ
  })

  it("hankaku は半角のみ通す", () => {
    const v = hankaku()
    expect(v("Dev123")).toBeNull()
    expect(v("ﾃｽﾄ")).toBeNull() // 半角カナ
    expect(v("開発部")).toBe("半角で入力してください")
  })

  it("zenkakuKatakana は全角カタカナ（＋長音符）のみ通す", () => {
    const v = zenkakuKatakana()
    expect(v("ヤマダタロウ")).toBeNull()
    expect(v("コーヒー")).toBeNull()
    expect(v("やまだ")).toBe("全角カタカナで入力してください") // ひらがな
    expect(v("ﾔﾏﾀﾞ")).toBe("全角カタカナで入力してください") // 半角カナ
  })

  it("hiragana はひらがな（＋長音符）のみ通す", () => {
    const v = hiragana()
    expect(v("やまだたろう")).toBeNull()
    expect(v("ヤマダ")).toBe("ひらがなで入力してください")
  })

  it("numeric は半角数字のみ通す", () => {
    const v = numeric()
    expect(v("30")).toBeNull()
    expect(v("３０")).toBe("数値で入力してください") // 全角数字
    expect(v("abc")).toBe("数値で入力してください")
  })

  it("email はメール形式のみ通す", () => {
    const v = email()
    expect(v("taro@example.com")).toBeNull()
    expect(v("not-an-email")).toBe("メールアドレスの形式ではありません")
  })

  it("oneOf は候補のいずれかのみ通す", () => {
    const v = oneOf(["開発部", "営業部"])
    expect(v("開発部")).toBeNull()
    expect(v("総務部")).toBe("開発部 / 営業部 のいずれかで入力してください")
    expect(oneOf(["A"], "AだけOK")("B")).toBe("AだけOK")
  })

  it("pattern は任意の正規表現でチェックできる", () => {
    const v = pattern(/^\d{3}-\d{4}$/, "郵便番号の形式ではありません")
    expect(v("123-4567")).toBeNull()
    expect(v("1234567")).toBe("郵便番号の形式ではありません")
  })

  it("combine は最初に失敗したバリデータのメッセージを返す", () => {
    const v = combine(hankaku(), pattern(/^\d+$/, "数値で入力してください"))
    expect(v("123")).toBeNull()
    expect(v("あいう")).toBe("半角で入力してください") // 1つ目で失敗
    expect(v("abc")).toBe("数値で入力してください") // 2つ目で失敗
  })

  it("メッセージは引数で差し替えられる", () => {
    expect(zenkaku("全角でお願いします")("Dev")).toBe("全角でお願いします")
  })
})
