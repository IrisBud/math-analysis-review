(() => {
  const q=window.REVIEW_SOLUTIONS;
  q['4.2:example:10']={
    type:'proof',
    statement:String.raw`函数 \(f\) 定义在区间 \(I\) 上。证明：\(f\) 在 \(I\) 上一致连续，当且仅当对任意 \(I\) 内的两列 \(\{x_n'\}\)、\(\{x_n''\}\)，只要 \(|x_n'-x_n''|\to0\)，就有 \(|f(x_n')-f(x_n'')|\to0\)。`,
    focus:'一致连续的数列判别法；必要性代入统一 δ，充分性用定义的否定构造两列。',
    reference:'华东师范大学《数学分析》第六版上册 §4.2 例 10，印刷第 78—79 页（PDF 第 91—92 页）。',
    solutionSource:'依据华师大第六版 §4.2 例 10 整理；补充量词顺序及按定义否定选点的细节。',
    solution:String.raw`顺推使用同一个统一阈值；逆推把阈值取成趋于零的数列，为每个阈值选见证点对。

必要性：假设 \(f\) 一致连续。给定 \(\varepsilon>0\)，选 \(\delta>0\)，使任意 \(u,v\in I\) 只要 \(|u-v|<\delta\) 就有 \(|f(u)-f(v)|<\varepsilon\)。若 \(|u_n-v_n|\to0\)，则存在 \(N\)，使 \(n>N\) 时 \(|u_n-v_n|<\delta\)，故 \(|f(u_n)-f(v_n)|<\varepsilon\)，得到函数值差趋零。

充分性：若 \(f\) 不一致连续，则存在 \(\varepsilon_0>0\)，使对每个 \(\delta>0\) 都存在点距小于 \(\delta\) 而函数值差不小于 \(\varepsilon_0\) 的点对。对每个 \(n\) 取 \(\delta=\frac1n\)，选 \(u_n,v_n\in I\) 满足
\[\begin{aligned}
|u_n-v_n|&<\tfrac1n,\\
|f(u_n)-f(v_n)|&\ge\varepsilon_0.
\end{aligned}\]
这两列点的距离趋零，但函数值差不趋零，与题设矛盾。`,
    exam:String.raw`必要性：假设 \(f\) 一致连续。给定 \(\varepsilon>0\)，选 \(\delta>0\)，使任意 \(u,v\in I\) 只要 \(|u-v|<\delta\) 就有 \(|f(u)-f(v)|<\varepsilon\)。若 \(|u_n-v_n|\to0\)，则存在 \(N\)，使 \(n>N\) 时 \(|u_n-v_n|<\delta\)，故 \(|f(u_n)-f(v_n)|<\varepsilon\)，得到函数值差趋零。

充分性：若 \(f\) 不一致连续，则存在 \(\varepsilon_0>0\)，使对每个 \(\delta>0\) 都存在点距小于 \(\delta\) 而函数值差不小于 \(\varepsilon_0\) 的点对。对每个 \(n\) 取 \(\delta=\frac1n\)，选 \(u_n,v_n\in I\) 满足
\[\begin{aligned}
|u_n-v_n|&<\tfrac1n,\\
|f(u_n)-f(v_n)|&\ge\varepsilon_0.
\end{aligned}\]
这两列点的距离趋零，但函数值差不趋零，与题设矛盾。`,
    guidance:'必要性中先按一致连续性固定 δ，再用两列距离趋零使它们最终落进 δ；充分性中反过来，把“每个 δ 都会失败”分别用在 δ 等于各个正整数的倒数上。固定的 ε₀ 不能随 n 改变。',
    chenSource:'陈纪修等《数学分析》第三版上册 §3.4 定理 3.4.5，印刷第 96 页（PDF 第 115 页），与华师大例 10 是相同的数列判别法；陈教材使用反证法证明充分性。',
    chenSolution:String.raw`陈定理的必要性：给定 \(\varepsilon>0\)，由一致连续性取统一的 \(\delta>0\)。若 \(|x_n'-x_n''|\to0\)，则存在 \(N\) 使 \(n>N\) 时 \(|x_n'-x_n''|<\delta\)，于是
\[
|f(x_n')-f(x_n'')|<\varepsilon,
\qquad |f(x_n')-f(x_n'')|\to0.
\]
充分性：反设 \(f\) 不一致连续，则存在 \(\varepsilon_0>0\)，对每个正整数 \(n\) 可按 \(\delta=\frac1n\) 选取两点，使
\[
|x_n'-x_n''|<\frac1n,\qquad
|f(x_n')-f(x_n'')|\ge\varepsilon_0.
\]
两点距离趋零，函数值差却不趋零，与定理假设矛盾，故 \(f\) 一致连续。两个方向均要求两列始终位于同一个定义区间。`,
    variantDeferred:true,
    verification:'华师大印刷 78—79 页例 10 与陈第三版印刷 96 页定理 3.4.5 已目视对照；数列和一致连续性的量词经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:example:11']={
    type:'proof',
    statement:String.raw`证明：函数 \(f(x)=\sin\frac1x\) 在 \((0,1)\) 上不一致连续。`,
    focus:'使用一致连续数列判别法的否定，找点距趋零而函数值差不趋零的两列。',
    reference:'华东师范大学《数学分析》第六版上册 §4.2 例 10—11，印刷第 79 页（PDF 第 92 页）。',
    solutionSource:'依据华师大第六版 §4.2 例 11 整理；补充两列都位于开区间以及点距趋零的估计。',
    solution:String.raw`把倒数选择成正弦取 0 和 1 的角度，使两个取值差始终为 1。

对 \(n\ge1\)，取
\[\begin{aligned}
u_n&=\tfrac1{2n\pi},\\
v_n&=\tfrac1{2n\pi+\frac\pi2}.
\end{aligned}\]
两点都在 \((0,1)\)。因 \(0<v_n<u_n\to0\)，有 \(0<u_n-v_n<u_n\to0\)。但是
\[\begin{aligned}
f(u_n)&=\sin(2n\pi)=0,\\
f(v_n)&=\sin(2n\pi+\tfrac\pi2)=1.
\end{aligned}\]
所以函数值差恒为 1。由一致连续的数列判别法，\(f\) 在 \((0,1)\) 上不一致连续。`,
    exam:String.raw`对 \(n\ge1\)，取
\[\begin{aligned}
u_n&=\tfrac1{2n\pi},\\
v_n&=\tfrac1{2n\pi+\frac\pi2}.
\end{aligned}\]
两点都在 \((0,1)\)。因 \(0<v_n<u_n\to0\)，有 \(0<u_n-v_n<u_n\to0\)。但是
\[\begin{aligned}
f(u_n)&=\sin(2n\pi)=0,\\
f(v_n)&=\sin(2n\pi+\tfrac\pi2)=1.
\end{aligned}\]
所以函数值差恒为 1。由一致连续的数列判别法，\(f\) 在 \((0,1)\) 上不一致连续。`,
    guidance:'正弦函数有固定的零点与取值为 1 的点；先让倒数分别取这些值，再把它们倒过来作为原自变量。两列都靠近 0，因而互相靠近，但函数值始终差 1。',
    chenSource:'陈纪修等《数学分析》第三版上册 §3.4 定理 3.4.5，印刷第 96 页（PDF 第 115 页），实际证明一致连续数列判别法；陈教材此处的示例是倒数函数，并非本题正弦复合函数。',
    chenSolution:String.raw`陈定理的必要性为：若 \(f\) 在区间上一致连续，且两列点满足 \(|x_n'-x_n''|\to0\)，则必有 \(|f(x_n')-f(x_n'')|\to0\)。其证明是：任给 \(\varepsilon>0\)，先由一致连续性取统一 \(\delta>0\)，再取 \(N\) 使 \(n>N\) 时 \(|x_n'-x_n''|<\delta\)，于是
\[
|f(x_n')-f(x_n'')|<\varepsilon.
\]
华师大本题取主解中两列，使点距趋零但函数值差恒为 1，违反陈定理的必要条件。两列的具体构造来自华师大本例，不误称为陈教材同题。`,
    variantDeferred:true,
    verification:'华师大印刷第 79 页例 11 与陈教材印刷第 96 页数列判别定理已目视核对；两列定义域和恒定函数值差经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:example:12']={
    type:'proof',
    statement:String.raw`设区间 \(I_1\) 的右端点 \(c\in I_1\)，区间 \(I_2\) 的左端点 \(c\in I_2\)。若 \(f\) 分别在 \(I_1\)、\(I_2\) 上一致连续，证明 \(f\) 在 \(I=I_1\cup I_2\) 上一致连续；两区间可有界也可无界。`,
    focus:'按两点落在同一区间或分居两区间分类；跨区间时通过共同端点分拆误差。',
    reference:'华东师范大学《数学分析》第六版上册 §4.2 例 12，印刷第 80 页（PDF 第 93 页）。',
    solutionSource:'依据华师大第六版 §4.2 例 12 整理；使用两区间一致连续性分别控制半个误差，补出跨端点距离关系。',
    solution:String.raw`两区间共用接点。无论点对在同一边还是跨过接点，都用同一个距离界。

任给 \(\varepsilon>0\)，用两段各自的一致连续性，对误差 \(\frac\varepsilon2\) 分别取距离界 \(\delta_1,\delta_2>0\)。令 \(\delta=\min(\delta_1,\delta_2)\)。

对任意 \(x,y\in I_1\cup I_2,\ |x-y|<\delta\)。若两点同属 \(I_i\)，由该段的距离界有 \(|f(x)-f(y)|<\frac\varepsilon2\)。若两点分居两段，交换名称使 \(x\in I_1,\ y\in I_2\)，则 \(x\le c\le y\)，故 \(c-x,y-c\le y-x<\delta\)。于是
\[
\begin{aligned}
&|f(x)-f(y)|\\
&\le |f(x)-f(c)|\\
&\quad+|f(c)-f(y)|\\
&<\tfrac\varepsilon2+\tfrac\varepsilon2=\varepsilon.
\end{aligned}
\]
同一个 \(\delta\) 对并集中的所有点对有效，所以 \(f\) 在 \(I_1\cup I_2\) 上一致连续。`,
    exam:String.raw`任给 \(\varepsilon>0\)，用两段各自的一致连续性，对误差 \(\frac\varepsilon2\) 分别取距离界 \(\delta_1,\delta_2>0\)。令 \(\delta=\min(\delta_1,\delta_2)\)。

对任意 \(x,y\in I_1\cup I_2,\ |x-y|<\delta\)。若两点同属 \(I_i\)，由该段的距离界有 \(|f(x)-f(y)|<\frac\varepsilon2\)。若两点分居两段，交换名称使 \(x\in I_1,\ y\in I_2\)，则 \(x\le c\le y\)，故 \(c-x,y-c\le y-x<\delta\)。于是
\[
\begin{aligned}
&|f(x)-f(y)|\\
&\le |f(x)-f(c)|\\
&\quad+|f(c)-f(y)|\\
&<\tfrac\varepsilon2+\tfrac\varepsilon2=\varepsilon.
\end{aligned}
\]
同一个 \(\delta\) 对并集中的所有点对有效，所以 \(f\) 在 \(I_1\cup I_2\) 上一致连续。`,
    guidance:'同一区间的两点可以直接使用已有条件；难点是两点分居两侧。共同端点恰好在两个区间里，可把函数值差拆成到端点的两段，并各分配一半误差。区间是否有界在这个证明中不影响结论。',
    variantDeferred:true,
    verification:'华师大印刷第 80 页例 12 已目视核对；共同端点属于两个区间、两点分类和统一 δ 经首轮检查。题面、解答与练习已逐题复核。'
  };
})();
