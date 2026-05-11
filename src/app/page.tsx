export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#f8f4ec] text-[#2f2a24]">
      <section className="mx-auto flex min-h-screen max-w-[1400px] flex-col px-6 py-10">
        {/* 헤더 */}
        <header className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-semibold tracking-[-0.04em]">
              아름결
            </h1>

            <p className="mt-2 text-sm text-[#8a8175]">
              기록이 쌓여, 결이 됩니다.
            </p>
          </div>

          <button className="rounded-full border border-[#ded6ca] bg-white px-5 py-2 text-sm transition hover:bg-[#f3eee5]">
            시작하기
          </button>
        </header>

        {/* 메인 */}
        <div className="mt-10 grid flex-1 gap-6 lg:grid-cols-[1.2fr_0.8fr]">
          {/* 좌측 카드 */}
          <div className="rounded-[32px] border border-[#e7dfd3] bg-[#fffaf3] p-8 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-[#8a8175]">오늘의 흐름</p>

                <h2 className="mt-2 text-2xl font-semibold">5월 11일</h2>
              </div>

              <div className="flex gap-2">
                <div className="h-3 w-3 rounded-full bg-[#93a285]" />
                <div className="h-3 w-3 rounded-full bg-[#d7b38c]" />
                <div className="h-3 w-3 rounded-full bg-[#b8c7d9]" />
              </div>
            </div>

            <div className="mt-10 grid grid-cols-7 gap-3 text-sm">
              {Array.from({ length: 35 }).map((_, i) => (
                <div
                  key={i}
                  className="aspect-square rounded-2xl border border-[#efe7dc] bg-[#fffdf9] p-3 transition hover:border-[#cfc4b4]"
                >
                  <div className="flex h-full flex-col justify-between">
                    <span className="text-[#5f574d]">{i + 1}</span>

                    <div className="flex gap-1">
                      {i % 3 === 0 && (
                        <div className="h-2 w-2 rounded-full bg-[#93a285]" />
                      )}

                      {i % 4 === 0 && (
                        <div className="h-2 w-2 rounded-full bg-[#d7b38c]" />
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* 우측 */}
          <div className="flex flex-col gap-6">
            <div className="rounded-[32px] border border-[#e7dfd3] bg-[#fffaf3] p-6">
              <p className="text-sm text-[#8a8175]">오늘의 기록</p>

              <h3 className="mt-3 text-xl font-semibold">
                작은 기록이 쌓여
                <br />
                나만의 결이 됩니다.
              </h3>
            </div>

            <div className="rounded-[32px] border border-[#e7dfd3] bg-[#fffaf3] p-6">
              <div className="flex items-center justify-between">
                <p className="font-medium">오늘의 루틴</p>

                <span className="text-sm text-[#8a8175]">3/5 완료</span>
              </div>

              <div className="mt-5 space-y-3">
                {["영어 단어 30개", "운동 30분", "독서 20분"].map((item) => (
                  <div
                    key={item}
                    className="flex items-center justify-between rounded-2xl bg-[#f6f1e8] px-4 py-3"
                  >
                    <span>{item}</span>

                    <div className="h-5 w-5 rounded-full border border-[#b8ad9d]" />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
