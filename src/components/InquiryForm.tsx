"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";

type InquiryFormProps = {
  companyName: string;
  companySlug: string;
  destinationEmail?: string;
  phone?: string;
  topics: string[];
};

export function InquiryForm({ companyName, companySlug, destinationEmail, phone, topics }: InquiryFormProps) {
  const [copied, setCopied] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const body = [
      `会社名・団体名：${data.get("organization") ?? ""}`,
      `お名前：${data.get("name") ?? ""}`,
      `メールアドレス：${data.get("email") ?? ""}`,
      `電話番号：${data.get("phone") ?? ""}`,
      `ご相談内容：${data.get("topic") ?? ""}`,
      "",
      String(data.get("message") ?? ""),
    ].join("\n");

    if (destinationEmail) {
      const subject = encodeURIComponent(`${companyName}へのお問い合わせ`);
      window.location.href = `mailto:${destinationEmail}?subject=${subject}&body=${encodeURIComponent(body)}`;
      return;
    }

    await navigator.clipboard.writeText(body);
    setCopied(true);
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <div className="inquiry-form__heading">
        <p className="eyebrow">INQUIRY</p>
        <h2>ご相談内容を入力</h2>
        <p>{destinationEmail ? "入力後、メール作成画面が開きます。図面や写真はメール作成画面で添付できます。" : phone ? "入力内容をコピーし、お電話でのご相談時にご利用いただけます。" : "入力内容をコピーし、お問い合わせ時にご利用いただけます。"}</p>
      </div>
      <div className="inquiry-form__fields">
        <label><span>会社名・団体名</span><input name="organization" autoComplete="organization" /></label>
        <label><span>お名前 <b>必須</b></span><input name="name" autoComplete="name" required /></label>
        <label><span>メールアドレス <b>必須</b></span><input name="email" type="email" autoComplete="email" required /></label>
        <label><span>電話番号</span><input name="phone" type="tel" autoComplete="tel" /></label>
        <label className="inquiry-form__wide"><span>ご相談内容 <b>必須</b></span><select name="topic" required defaultValue=""><option value="" disabled>選択してください</option>{topics.map((topic) => <option key={topic} value={topic}>{topic}</option>)}</select></label>
        <label className="inquiry-form__wide"><span>お問い合わせ内容 <b>必須</b></span><textarea name="message" rows={7} required placeholder="用途、仕様、数量、場所、希望時期などをお書きください。" /></label>
        <label className="inquiry-form__consent"><input type="checkbox" required /><span><Link href={`/renewal/${companySlug}/policy`}>個人情報の取扱い</Link>に同意する</span></label>
        <div className="inquiry-form__submit">
          <button type="submit">{destinationEmail ? "メール作成画面へ" : "相談内容をコピー"}<span aria-hidden="true">→</span></button>
          {!destinationEmail && phone && <a href={`tel:${phone.replace(/-/g, "")}`}>電話をかける {phone}</a>}
          <p aria-live="polite">{copied ? "相談内容をコピーしました。" : ""}</p>
        </div>
      </div>
    </form>
  );
}
