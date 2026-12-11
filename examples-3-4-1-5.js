window.REVIEW_SOLUTIONS['3.4:example:1'] = {
  "statement": "求 \\(\\displaystyle\\lim_{x\\to\\pi}\\frac{\\sin x}{\\pi-x}\\)。",
  "focus": "把趋近 π 的自变量平移为趋近 0，注意分母符号。",
  "solution": "令 \\(t=\\pi-x\\)，则 \\(t\\to0\\)、\\(\\sin x=\\sin(\\pi-t)=\\sin t\\)。去心邻域中 \\(t\\ne0\\)，所以\n\\[\n\\frac{\\sin x}{\\pi-x}=\\frac{\\sin t}{t}\\longrightarrow\\boxed1.\n\\]\n补充／后续内容：按洛必达法则，导数之比为 \\(\\cos x/(-1)\\to1\\)，但此法使用第六章。",
  "exam": "令 \\(t=\\pi-x\\to0\\)，则 \\(\\sin x=\\sin t\\)，故原极限为 \\(\\lim_{t\\to0}\\sin t/t=1\\)。",
  "guidance": "基础极限需要分子和分母是同一个趋零量；先观察 π−x，将正弦也写成这个量的正弦，避免符号错误。",
  "type": "calculation",
  "reference": "华师大《数学分析》第六版上册 §3.4 例 1，印刷第 56 页（PDF 第 69 页）。",
  "solutionSource": "依据华师大第六版 §3.4 例 1，补全条件和计算；陈教材相应基础证明另列。",
  "chenSource": "陈纪修等《数学分析》第三版上册 §3.1 例 3.1.4，印刷第 64—65 页（PDF 第 83—84 页），用夹逼证明 sin t/t→1；这与华师大 §3.4 所用基础极限相同，陈教材另在证明中使用半角恒等式。",
  "chenSolution": "陈例先用几何不等式 \\(\\sin t<t<\\tan t\\)（\\(0<t<\\pi/2\\)）得到 \\(\\cos t<\\sin t/t<1\\)，再利用正偶对称性覆盖负 t。由 \\(\\cos t\\to1\\) 和夹逼，\\(\\sin t/t\\to1\\)。陈例进一步用 \\(1-\\cos t=2\\sin^2(t/2)\\) 控制余弦，这是本节三角极限的重要依据。",
  "variantDeferred": true,
  "verification": "华师大原例及陈教材相关基础证明已首轮对照；独立数学二审尚未完成。举一反三暂缓补充。"
};
window.REVIEW_SOLUTIONS['3.4:example:2'] = {
  "statement": "求 \\(\\displaystyle\\lim_{x\\to0}\\frac{1-\\cos x}{x^2}\\)。",
  "focus": "半角恒等式把余弦差化为正弦基本极限的平方。",
  "solution": "令 \\(t=\\frac{x}{2}\\)。由半角恒等式，当 \\(x\\ne0\\) 时，\n\\[\n\\frac{1-\\cos x}{x^2}=\\frac12\\left(\\frac{\\sin t}{t}\\right)^2\\longrightarrow\\boxed{\\frac12}.\n\\]\n补充／后续内容：也可两次应用洛必达法则，得到 \\(\\frac{\\cos x}{2}\\to\\frac12\\)，须满足其适用条件。",
  "exam": "令 \\(t=\\frac{x}{2}\\)。由半角公式，\\(\\frac{1-\\cos x}{x^2}=\\tfrac12(\\frac{\\sin t}{t})^2\\to\\frac12\\)。",
  "guidance": "余弦与 1 的差没有直接给出 sin t/t，半角公式先把它变成平方，再把 x² 与 (x/2)² 配成基础极限。",
  "type": "calculation",
  "reference": "华师大《数学分析》第六版上册 §3.4 例 2，印刷第 56 页（PDF 第 69 页）。",
  "solutionSource": "依据华师大第六版 §3.4 例 2，补全条件和计算；陈教材相应基础证明另列。",
  "chenSource": "陈纪修等《数学分析》第三版上册 §3.1 例 3.1.4，印刷第 64—65 页（PDF 第 83—84 页），用夹逼证明 sin t/t→1；这与华师大 §3.4 所用基础极限相同，陈教材另在证明中使用半角恒等式。",
  "chenSolution": "陈例先用几何不等式 \\(\\sin t<t<\\tan t\\)（\\(0<t<\\pi/2\\)）得到 \\(\\cos t<\\sin t/t<1\\)，再利用正偶对称性覆盖负 t。由 \\(\\cos t\\to1\\) 和夹逼，\\(\\sin t/t\\to1\\)。陈例进一步用 \\(1-\\cos t=2\\sin^2(t/2)\\) 控制余弦，这是本节三角极限的重要依据。",
  "variantDeferred": true,
  "verification": "华师大原例及陈教材相关基础证明已首轮对照；独立数学二审尚未完成。举一反三暂缓补充。"
};
window.REVIEW_SOLUTIONS['3.4:example:3'] = {
  "statement": "求 \\(\\displaystyle\\lim_{x\\to0}(1+2x)^{1/x}\\)。",
  "focus": "1 的无穷次方型：配出底数增量的倒数。",
  "solution": "当 x 充分靠近 0 时 \\(1+2x>0\\)。令 \\(u=2x\\to0\\)，则\n\\[\n(1+2x)^{1/x}=\\left[(1+u)^{1/u}\\right]^2\\longrightarrow\\boxed{e^2}.\n\\]\n这里先构造基本形式，剩余指数 2 是固定整数，不需要提前使用变量指数的连续性。",
  "exam": "令 \\(u=2x\\to0\\)，\\((1+2x)^{1/x}=[(1+u)^{1/u}]^2\\to e^2\\)。",
  "guidance": "底数是 1+2x，就先把 2x 作为整体增量；基本极限的指数需要 1/(2x)，原指数是它的两倍，故最后取平方。",
  "type": "calculation",
  "reference": "华师大《数学分析》第六版上册 §3.4 例 3，印刷第 57 页（PDF 第 70 页）。",
  "solutionSource": "依据华师大第六版 §3.4 例 3，补全条件和计算；陈教材相应基础证明另列。",
  "chenSource": "陈纪修等《数学分析》第三版上册 §3.1 例 3.1.13，印刷第 71—72 页（PDF 第 90—91 页），证明 (1+1/t)^t→e；所给题面不是华师大本例，以下是其作为基础极限的对应证明。",
  "chenSolution": "陈例对 \\(t\\to+\\infty\\) 令 \\(n=[t]\\)，把 \\((1+1/t)^t\\) 夹在 \\((1+1/(n+1))^n\\) 与 \\((1+1/n)^{n+1}\\) 之间，两个数列都趋于 e。负无穷侧令 \\(t=-y\\)，化为 \\((1+1/(y-1))^{y-1}(1+1/(y-1))\\to e\\)。因此双侧无穷成立；令 \\(u=1/t\\) 得 \\((1+u)^{1/u}\\to e\\)。",
  "variantDeferred": true,
  "verification": "华师大原例及陈教材相关基础证明已首轮对照；独立数学二审尚未完成。举一反三暂缓补充。"
};
window.REVIEW_SOLUTIONS['3.4:example:4'] = {
  "statement": "求 \\(\\displaystyle\\lim_{x\\to0}(1-x)^{1/x}\\)。",
  "focus": "1 的无穷次方型：令增量为 −x，保留负指数。",
  "solution": "当 x 接近 0 时底数 \\(1-x>0\\)。令 \\(u=-x\\to0\\)，则 \\(1/x=-1/u\\)，所以\n\\[\n(1-x)^{1/x}=\\left[(1+u)^{1/u}\\right]^{-1}\n\\longrightarrow\\boxed{e^{-1}}.\n\\]\n基本极限为 e>0，故取倒数合法。",
  "exam": "令 \\(u=-x\\to0\\)，则 \\((1-x)^{1/x}=[(1+u)^{1/u}]^{-1}\\to1/e\\)。",
  "guidance": "凑出 1+u 后，原来的 1/x 变成 −1/u，负号意味着取倒数；不要只替换底数而遗漏指数。",
  "type": "calculation",
  "reference": "华师大《数学分析》第六版上册 §3.4 例 4，印刷第 57 页（PDF 第 70 页）。",
  "solutionSource": "依据华师大第六版 §3.4 例 4，补全条件和计算；陈教材相应基础证明另列。",
  "chenSource": "陈纪修等《数学分析》第三版上册 §3.1 例 3.1.13，印刷第 71—72 页（PDF 第 90—91 页），证明 (1+1/t)^t→e；所给题面不是华师大本例，以下是其作为基础极限的对应证明。",
  "chenSolution": "陈例对 \\(t\\to+\\infty\\) 令 \\(n=[t]\\)，把 \\((1+1/t)^t\\) 夹在 \\((1+1/(n+1))^n\\) 与 \\((1+1/n)^{n+1}\\) 之间，两个数列都趋于 e。负无穷侧令 \\(t=-y\\)，化为 \\((1+1/(y-1))^{y-1}(1+1/(y-1))\\to e\\)。因此双侧无穷成立；令 \\(u=1/t\\) 得 \\((1+u)^{1/u}\\to e\\)。",
  "variantDeferred": true,
  "verification": "华师大原例及陈教材相关基础证明已首轮对照；独立数学二审尚未完成。举一反三暂缓补充。"
};
window.REVIEW_SOLUTIONS['3.4:example:5'] = {
  "statement": "求 \\(\\displaystyle\\lim_{n\\to\\infty}\\left(1+\\frac1n-\\frac1{n^2}\\right)^n\\)。",
  "focus": "1 的无穷次方型；以已学数列 e 与函数基本极限夹逼。",
  "solution": "当 \\(n\\ge2\\) 时设 \\(u_n=(n-1)/n^2>0\\)、\\(t_n=1/u_n=n^2/(n-1)\\to+\\infty\\)。因为 \\(t_n-2\\le n\\)，底数 \\(1+u_n>1\\)，所以\n\\[\n(1+u_n)^{t_n-2}\\le(1+u_n)^n\n<\\left(1+\\frac1n\\right)^n.\n\\]\n右侧趋于 e。左侧可写作\n\\[\n\\left(1+\\frac1{t_n}\\right)^{t_n}\\frac1{(1+u_n)^2}\\longrightarrow e\\cdot1=e,\n\\]\n其中前一个数列极限由本节函数基本极限及归结原则得到。故由迫敛性，原极限为 \\(\\boxed e\\)。\n\n补充／后续内容：用对数与 \\(\\ln(1+u)\\sim u\\)，可得对数趋于 \\(n(1/n-1/n^2)\\to1\\)，再由指数函数连续性得到 e；这是后续知识。",
  "exam": "令 \\(u_n=(n-1)/n^2\\)、\\(t_n=1/u_n\\to\\infty\\)。当 \\(n\\ge2\\)，\\(t_n-2\\le n\\)，故\n\\[\n\\frac{(1+1/t_n)^{t_n}}{(1+u_n)^2}\n\\le(1+u_n)^n<\\left(1+\\frac1n\\right)^n.\n\\]\n左右两侧均趋于 e，故极限为 e。",
  "guidance": "增量不是恰好 1/n，不能直接把原式当作 (1+1/n)^n。上界容易取得；对下界构造增量的倒数 tₙ，并以固定次数的因子修正指数，就能在当前知识范围内使用夹逼。",
  "type": "calculation",
  "reference": "华师大《数学分析》第六版上册 §3.4 例 5，印刷第 57—58 页（PDF 第 70—71 页）。",
  "solutionSource": "依据华师大第六版 §3.4 例 5，补全条件和计算；陈教材相应基础证明另列。",
  "chenSource": "陈纪修等《数学分析》第三版上册 §3.1 例 3.1.13，印刷第 71—72 页（PDF 第 90—91 页），证明 (1+1/t)^t→e；所给题面不是华师大本例，以下是其作为基础极限的对应证明。",
  "chenSolution": "陈例对 \\(t\\to+\\infty\\) 令 \\(n=[t]\\)，把 \\((1+1/t)^t\\) 夹在 \\((1+1/(n+1))^n\\) 与 \\((1+1/n)^{n+1}\\) 之间，两个数列都趋于 e。负无穷侧令 \\(t=-y\\)，化为 \\((1+1/(y-1))^{y-1}(1+1/(y-1))\\to e\\)。因此双侧无穷成立；令 \\(u=1/t\\) 得 \\((1+u)^{1/u}\\to e\\)。",
  "variantDeferred": true,
  "verification": "华师大原例及陈教材相关基础证明已首轮对照；独立数学二审尚未完成。举一反三暂缓补充。"
};
