window.REVIEW_TOPICS = {
  "oneinf": {
    "id": "oneinf",
    "title": "1 的无穷次方型：凑 1",
    "status": "本专题含 4 道自编题与 1 道教材原题，已逐题核对；相关期中改编题附在对应位置。",
    "boundary": "主解使用华师大第六版上册 §3.4 两个重要的极限、§4.3 例 2 对数极限与指数函数连续性：印刷第 55—57、83—84 页。若尚未学到 §4.3，请先把对数法视为后续内容。",
    "items": [
      {
        "number": 1,
        "title": "直接识别 1 的无穷次方型",
        "statement": "求 \\(\\displaystyle\\lim_{n\\to\\infty}(1+2/n)^n\\)。",
        "solution": "当 \\(n\\ge1\\) 时底数为正。设 \\(y_n=(1+2/n)^n\\)，利用 \\(\\ln(1+t)/t\\to1\\)，\n\\[\n\\ln y_n\n=n\\ln(1+2/n)\n=2\\frac{\\ln(1+2/n)}{2/n}\\longrightarrow2.\n\\]\n由指数函数的连续性，\\(y_n=e^{\\ln y_n}\\to\\boxed{e^2}\\)。",
        "exam": "设 \\(y_n=(1+2/n)^n\\)。底数为正，且\n\\[\n\\ln y_n=2\\frac{\\ln(1+2/n)}{2/n}\\to2,\n\\quad y_n\\to e^2.\n\\]",
        "guidance": "先识别底数趋于 1、指数趋于无穷，再让对数中的增量出现为 2/n。不能把底数与指数分别取极限后直接得到 1。"
      },
      {
        "number": 2,
        "title": "分式底数强制凑 1",
        "statement": "求 \\(\\displaystyle\\lim_{x\\to0}\\left(\\frac{1+3x}{1+x}\\right)^{1/x}\\)。",
        "solution": "在 0 的充分小邻域中 \\(1+x\\) 和 \\(1+3x\\) 均为正。先凑出 1：\n\\[\n\\frac{1+3x}{1+x}=1+\\frac{2x}{1+x}.\n\\]\n记 \\(u=2x/(1+x)\\)，则 \\(u\\to0\\)，且 \\(u/x\\to2\\)。设原式为 \\(y\\)，对 \\(x\\ne0\\) 取对数：\n\\[\n\\ln y=\\frac{\\ln(1+u)}u\\frac ux\\longrightarrow1\\cdot2=2.\n\\]\n这里 \\(x\\ne0\\) 且充分接近 0 时 \\(u\\ne0\\)。由指数函数连续性，所求为 \\(\\boxed{e^2}\\)。",
        "exam": "近 0 时底数为正。设 \\(y=((1+3x)/(1+x))^{1/x}\\)，令 \\(u=2x/(1+x)\\)，则 \\((1+3x)/(1+x)=1+u\\)，且 \\(u/x\\to2\\)。故\n\\[\n\\ln y=\\frac{\\ln(1+u)}u\\frac ux\\to2,\\qquad y\\to e^2.\n\\]",
        "guidance": "分式本身不易看出 1 的无穷次方型，先算“分式减 1”，得到真正趋于 0 的增量。取对数前还要确认底数在所讨论邻域内为正。"
      },
      {
        "number": 3,
        "title": "三角函数与二次量",
        "statement": "求 \\(\\displaystyle\\lim_{x\\to0}(\\cos x)^{1/x^2}\\)。",
        "solution": "当 x 充分接近 0 时，\\(\\cos x>0\\)。设 \\(y=(\\cos x)^{1/x^2}\\)，则 \\(\\ln y\\) 可写成以下两因子的乘积：\n\\[\n\\begin{aligned}\ns&=\\frac{x}{2}\\longrightarrow0,\\\\\n\\frac{\\ln(\\cos x)}{\\cos x-1}&\\longrightarrow1,\\\\\n\\frac{\\cos x-1}{x^2}&=-\\frac{2\\sin^2 s}{x^2}\\\\\n&=-\\frac12\\left(\\frac{\\sin s}{s}\\right)^2\\\\\n&\\longrightarrow-\\frac12.\n\\end{aligned}\n\\]\n当 \\(x\\ne0\\) 且充分接近 0 时，\\(\\cos x-1\\ne0\\)，所以乘积确为 \\(\\frac{\\ln(\\cos x)}{x^2}\\)。故 \\(\\ln y\\to-\\frac12\\)，由指数函数连续性得 \\(y\\to\\boxed{e^{-\\frac12}}\\)。",
        "exam": "近 0 时 \\(\\cos x>0\\)，令 \\(y=(\\cos x)^{1/x^2}\\)。由 \\(\\ln(1+t)/t\\to1\\) 和半角公式，\n\\[\n\\begin{aligned}\ns&=\\frac{x}{2}\\longrightarrow0,\\\\\n\\frac{\\ln(\\cos x)}{\\cos x-1}&\\longrightarrow1,\\\\\n\\frac{\\cos x-1}{x^2}&=-\\frac{2\\sin^2 s}{x^2}\\\\\n&=-\\frac12\\left(\\frac{\\sin s}{s}\\right)^2\\\\\n&\\longrightarrow-\\frac12.\n\\end{aligned}\n\\]\n因此 \\(\\ln y=\\frac{\\ln(\\cos x)}{\\cos x-1}\\cdot\\frac{\\cos x-1}{x^2}\\to-\\frac12\\)，故 \\(y\\to e^{-1/2}\\)。",
        "guidance": "这里底数与 1 的差是二次量，不能只看 \\(\\cos x\\to1\\)。用半角公式将它和已学的 \\(\\sin t/t\\to1\\) 联系起来，再计算对数的极限。"
      },
      {
        "number": 4,
        "title": "交替参数：两组子列",
        "statement": "判断数列 \\(\\displaystyle a_n=(1+(-1)^n/n)^n\\) 是否收敛；若不收敛，说明理由。",
        "solution": "当 \\(n\\ge2\\) 时底数为正。对于偶数项，\n\\[\n\\ln a_{2k}\n=2k\\ln(1+1/(2k))\n=\\frac{\\ln(1+1/(2k))}{1/(2k)}\\longrightarrow1,\n\\]\n故 \\(a_{2k}\\to e\\)。对于奇数项，令 \\(n=2k-1\\to\\infty\\)，有\n\\[\n\\ln a_n\n=n\\ln(1-1/n)\n=-\\frac{\\ln(1-1/n)}{-1/n}\\longrightarrow-1,\n\\]\n故奇数子列趋于 \\(e^{-1}\\)。两个子列极限不同，因此原数列发散。有限个前项不影响结论。",
        "exam": "偶数 n 时 \\(n\\ln(1+1/n)\\to1\\)，故 \\(a_{2k}\\to e\\)；奇数 n 时 \\(n\\ln(1-1/n)\\to-1\\)，故 \\(a_{2k-1}\\to e^{-1}\\)。两子列极限不同，原数列发散。",
        "guidance": "不能把 ((-1)^n) 当成固定参数。分别看偶数项与奇数项，底数中增量的符号不同，最后比较两个子列的极限。"
      },
      {
        "number": 5,
        "title": "含参数：双侧极限与底数条件",
        "statement": "设 \\(a,b\\in\\mathbb R\\)。讨论 \\(\\displaystyle\\lim_{x\\to0}(1+ax+bx^2)^{1/x^2}\\) 是否存在；存在时求极限。",
        "solution": "对固定的 a、b，当 x 充分接近 0 时 \\(1+ax+bx^2>0\\)，故实数幂有定义。设 \\(y=(1+ax+bx^2)^{1/x^2}\\)、\\(u=ax+bx^2\\)。\n\n若 \\(a=0,b=0\\)，原式恒为 1。若 \\(a=0,b\\ne0\\)，对 \\(x\\ne0\\)，\n\\[\n\\ln y=\\frac{\\ln(1+bx^2)}{bx^2}\\,b\\longrightarrow b,\n\\]\n因此 \\(y\\to e^b\\)。\n\n若 \\(a\\ne0\\)，取足够小的去心邻域使 \\(a+bx\\ne0\\)，则 \\(u=x(a+bx)\\ne0\\)，并且\n\\[\n\\ln y=\\frac{\\ln(1+u)}u\\left(\\frac a x+b\\right).\n\\]\n第一因子趋于 1，而 \\(a/x+b\\) 在 \\(x\\to0^+\\) 与 \\(x\\to0^-\\) 时分别趋于符号相反的无穷。因此原式一侧趋于 0，另一侧趋于 \\(+\\infty\\)，双侧有限极限不存在。\n\n所以当且仅当 \\(a=0\\) 时双侧有限极限存在，其值为 \\(\\boxed{e^b}\\)；\\(a\\ne0\\) 时不存在。",
        "exam": "近 0 时底数为正，设 \\(y=(1+ax+bx^2)^{1/x^2}\\)。若 \\(a=0\\)，由 \\(\\ln(1+t)/t\\to1\\)，得 \\(\\ln y\\to b\\)，故 \\(y\\to e^b\\)（\\(b=0\\) 时原式恒为 1）。若 \\(a\\ne0\\)，\\(\\ln y=[\\ln(1+u)/u](a/x+b)\\)，其中 \\(u=ax+bx^2\\)，第一因子趋于 1，而第二因子在两侧趋于符号相反的无穷，故双侧极限不存在。",
        "guidance": "分类的关键是线性项是否消失。指数为 (1/x^2)，如果底数的增量仍有 (ax)，取对数后会留下 (a/x)，其左右两侧行为不同；只有 (a=0) 才由二次项产生有限对数极限。"
      }
    ]
  }
};

