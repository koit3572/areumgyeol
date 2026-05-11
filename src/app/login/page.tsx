"use client";

import { FormEvent, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase } from "@/lib/supabase/client";

export default function LoginPage() {
  const router = useRouter();

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState("");

  const isLogin = mode === "login";

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setIsLoading(true);
    setMessage("");

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) {
          setMessage("이메일 또는 비밀번호를 확인해주세요.");
          return;
        }

        router.push("/");
        router.refresh();
        return;
      }

      const { error } = await supabase.auth.signUp({
        email,
        password,
      });

      if (error) {
        setMessage("회원가입에 실패했습니다. 입력 정보를 확인해주세요.");
        return;
      }

      setMessage("회원가입이 완료되었습니다. 이메일 인증 후 로그인해주세요.");
      setMode("login");
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#f8f4ec] px-5 py-10 text-[#2f2a24]">
      <section className="mx-auto flex min-h-[calc(100vh-80px)] max-w-[1100px] items-center justify-center">
        <div className="grid w-full overflow-hidden rounded-[36px] border border-[#e7dfd3] bg-[#fffaf3] shadow-[0_24px_80px_rgba(47,42,36,0.08)] lg:grid-cols-[1fr_0.9fr]">
          <div className="hidden bg-[#f2eadf] p-10 lg:block">
            <div className="flex h-full flex-col justify-between rounded-[28px] border border-[#e3d8ca] bg-[#fffaf3]/70 p-8">
              <div>
                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-full bg-[#e6ecdc] text-2xl">
                  잎
                </div>

                <h1 className="text-4xl font-semibold tracking-[-0.05em]">
                  아름결
                </h1>

                <p className="mt-4 text-sm leading-6 text-[#8a8175]">
                  공부, 기록, 일정이 하나의 흐름으로 쌓이는 공간.
                  <br />
                  작은 하루가 모여 나만의 결이 됩니다.
                </p>
              </div>

              <div className="rounded-[24px] bg-[#f8f4ec] p-5 text-sm text-[#6f665b]">
                기록이 쌓여, 결이 됩니다.
              </div>
            </div>
          </div>

          <div className="p-7 sm:p-10">
            <div className="mx-auto max-w-[390px]">
              <div className="mb-8">
                <p className="text-sm text-[#8a8175]">
                  {isLogin ? "다시 만나서 반가워요." : "아름결을 시작해보세요."}
                </p>

                <h2 className="mt-2 text-3xl font-semibold tracking-[-0.04em]">
                  {isLogin ? "로그인" : "회원가입"}
                </h2>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium">
                    이메일
                  </label>

                  <input
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                    placeholder="email@example.com"
                    className="h-12 w-full rounded-2xl border border-[#e1d8cb] bg-white px-4 text-sm outline-none transition placeholder:text-[#b4aa9c] focus:border-[#8f9d7a]"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium">
                    비밀번호
                  </label>

                  <input
                    type="password"
                    value={password}
                    onChange={(event) => setPassword(event.target.value)}
                    required
                    minLength={6}
                    placeholder="6자 이상 입력"
                    className="h-12 w-full rounded-2xl border border-[#e1d8cb] bg-white px-4 text-sm outline-none transition placeholder:text-[#b4aa9c] focus:border-[#8f9d7a]"
                  />
                </div>

                {message && (
                  <div className="rounded-2xl bg-[#f3eee5] px-4 py-3 text-sm text-[#6f665b]">
                    {message}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={isLoading}
                  className="h-12 w-full rounded-2xl bg-[#7d8b6f] text-sm font-semibold text-white transition hover:bg-[#6f7d61] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? "처리 중..." : isLogin ? "로그인" : "회원가입"}
                </button>
              </form>

              <div className="mt-6 text-center text-sm text-[#8a8175]">
                {isLogin ? "아직 계정이 없나요?" : "이미 계정이 있나요?"}

                <button
                  type="button"
                  onClick={() => {
                    setMode(isLogin ? "signup" : "login");
                    setMessage("");
                  }}
                  className="ml-2 font-semibold text-[#6f7d61]"
                >
                  {isLogin ? "회원가입" : "로그인"}
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
