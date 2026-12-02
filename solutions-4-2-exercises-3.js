(() => {
  const q=window.REVIEW_SOLUTIONS;
  const source='参考文件名标注第五版的《教材习题详解》上册习题 4.2，印刷第 169—170 页（PDF 第 62—63 页）；资料封面版次仍待独立确认。';
  q['4.2:exercise:9']={
    type:'proof',
    statement:String.raw`证明：若 \(f\) 在 \([a,b]\) 上连续，且对任何 \(x\in[a,b]\) 都有 \(f(x)\ne0\)，则 \(f\) 在 \([a,b]\) 上恒正或恒负。`,
    focus:'用零点存在定理反证连续且无零点的函数不能变号。',
    reference:'华师大第六版上册 §4.2 零点存在定理与习题第 9 题，印刷第 75、81 页（PDF 第 88、94 页）。',
    solutionSource:source+' 第 9 题完整题面已对照一致。',
    solution:String.raw`若函数同时取正、负值，就在相应的两点之间找零点。

非零条件保证每个函数值严格为正或严格为负。若 \(f\) 同时取两个符号的值，可取 \(u,v\in[a,b]\)，使 \(u<v\) 且 \(f(u)f(v)<0\)。因为 \(f\) 在闭区间 \([u,v]\) 连续，零点定理给出 \(\xi\in(u,v)\)，满足 \(f(\xi)=0\)，矛盾。因此 \(f\) 在 \([a,b]\) 上恒正或恒负。`,
    exam:String.raw`非零条件保证每个函数值严格为正或严格为负。若 \(f\) 同时取两个符号的值，可取 \(u,v\in[a,b]\)，使 \(u<v\) 且 \(f(u)f(v)<0\)。因为 \(f\) 在闭区间 \([u,v]\) 连续，零点定理给出 \(\xi\in(u,v)\)，满足 \(f(\xi)=0\)，矛盾。因此 \(f\) 在 \([a,b]\) 上恒正或恒负。`,
    guidance:'“既有正值又有负值”会迫使连续曲线经过零；把恒号的结论取反后，直接在这两个点之间使用零点定理。无零点是必要条件，不能省略。',
    variantDeferred:true,
    verification:'六版原题与标注五版答案第 9 题完整条件已首轮对照；零点定理的区间和无零点条件经检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:10']={
    type:'proof',
    statement:'证明：任一实系数奇次方程至少有一个实根。',
    focus:'奇次多项式两端函数值最终异号，结合连续性与零点定理。',
    reference:'华师大第六版上册 §4.2 零点存在定理与习题第 10 题，印刷第 75、81 页（PDF 第 88、94 页）。',
    solutionSource:source+' 第 10 题题面与结论已对照一致，补充分首项系数符号的说明。',
    solution:String.raw`最高次项决定两端符号。选一对有限端点后才能使用零点定理。

写 \(P(x)=c x^{2m+1}+\sum_{j=0}^{2m}a_jx^j\)，\(c\ne0\)。当 \(|x|\to\infty\) 时，
\[
\frac{P(x)}{x^{2m+1}}
=c+\sum_{j=0}^{2m}\frac{a_j}{x^{2m+1-j}}\longrightarrow c .
\]
因此可取 \(R>0\)，使 \(\frac{P(R)}{R^{2m+1}}\) 和 \(\frac{P(-R)}{(-R)^{2m+1}}\) 都具有 \(c\) 的符号。因 \(R^{2m+1}\) 与 \((-R)^{2m+1}\) 符号相反，所以 \(P(-R)P(R)<0\)。\(P\) 在 \([-R,R]\) 连续，由零点定理得到至少一个实根。`,
    exam:String.raw`写 \(P(x)=c x^{2m+1}+\sum_{j=0}^{2m}a_jx^j\)，\(c\ne0\)。当 \(|x|\to\infty\) 时，
\[
\frac{P(x)}{x^{2m+1}}
=c+\sum_{j=0}^{2m}\frac{a_j}{x^{2m+1-j}}\longrightarrow c .
\]
因此可取 \(R>0\)，使 \(\frac{P(R)}{R^{2m+1}}\) 和 \(\frac{P(-R)}{(-R)^{2m+1}}\) 都具有 \(c\) 的符号。因 \(R^{2m+1}\) 与 \((-R)^{2m+1}\) 符号相反，所以 \(P(-R)P(R)<0\)。\(P\) 在 \([-R,R]\) 连续，由零点定理得到至少一个实根。`,
    guidance:'奇次幂在正、负无穷方向符号相反，最高次项在足够远处决定多项式符号。找到两个有限端点异号后，才能将零点定理用于相应闭区间；定理只保证至少一个根。',
    variantDeferred:true,
    verification:'六版第 10 题与标注五版答案第 10 题已对照；首项系数符号、奇次性和有限端点经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:11']={
    type:'proof',
    statement:String.raw`（1）试用一致连续的定义证明：若 \(f,g\) 都在区间 \(I\) 上一致连续，则 \(f\pm g\) 也在 \(I\) 上一致连续。
（2）请举例说明：\(f,g\) 都在区间 \(I\) 上一致连续，但 \(fg\) 或 \(\frac fg\)（\(g\ne0\)）不一定在 \(I\) 上一致连续。`,
    focus:'一致连续定义的误差分配；乘积和商分别用满足条件的反例。',
    reference:'华师大第六版上册 §4.2 一致连续定义和例 9、11，习题第 11 题，印刷第 78—79、81 页（PDF 第 91—92、94 页）。',
    solutionSource:source+' 仅部分对应：第五版资料第 11 题只证明和的一致连续性；六版还要求差及乘积、商的反例，以下自行补全，不能标为完整同题原解。',
    solution:String.raw`和差可以把误差拆开。乘积和商需另找例子，展示两个输入任意靠近而输出差不趋零。

（1）任给 \(\varepsilon>0\)。由一致连续性，对 \(f,g\) 分别取使其值差小于 \(\frac\varepsilon2\) 的统一阈值 \(\delta_f,\delta_g>0\)，令 \(\delta=\min(\delta_f,\delta_g)\)。若 \(x,y\in I,\ |x-y|<\delta\)，则
\[
\begin{aligned}
&|(f\pm g)(x)-(f\pm g)(y)|\\
&\le|f(x)-f(y)|\\
&\quad+|g(x)-g(y)|<\varepsilon.
\end{aligned}
\]
所以 \(f+g,f-g\) 都一致连续。

（2）在 \(I=(0,\infty)\) 上取 \(f(x)=g(x)=x\)，两者一致连续。取 \(x_n=n,\ y_n=n+\frac1n\)，则 \(|x_n-y_n|\to0\)，但
\[
\begin{aligned}
&(fg)(y_n)-(fg)(x_n)\\
&=2+\tfrac1{n^2}\to2.
\end{aligned}
\]
故乘积不一致连续。再取 \(f(x)=1,\ g(x)=x\)，仍都一致连续且 \(g>0\)。以 \(u_n=\frac1n,\ v_n=\frac1{n+1}\) 比较，点距趋零，而 \(|\frac1{u_n}-\frac1{v_n}|=1\)。故商也不一定一致连续。`,
    exam:String.raw`（1）任给 \(\varepsilon>0\)。由一致连续性，对 \(f,g\) 分别取使其值差小于 \(\frac\varepsilon2\) 的统一阈值 \(\delta_f,\delta_g>0\)，令 \(\delta=\min(\delta_f,\delta_g)\)。若 \(x,y\in I,\ |x-y|<\delta\)，则
\[
\begin{aligned}
&|(f\pm g)(x)-(f\pm g)(y)|\\
&\le|f(x)-f(y)|\\
&\quad+|g(x)-g(y)|<\varepsilon.
\end{aligned}
\]
所以 \(f+g,f-g\) 都一致连续。

（2）在 \(I=(0,\infty)\) 上取 \(f(x)=g(x)=x\)，两者一致连续。取 \(x_n=n,\ y_n=n+\frac1n\)，则 \(|x_n-y_n|\to0\)，但
\[
\begin{aligned}
&(fg)(y_n)-(fg)(x_n)\\
&=2+\tfrac1{n^2}\to2.
\end{aligned}
\]
故乘积不一致连续。再取 \(f(x)=1,\ g(x)=x\)，仍都一致连续且 \(g>0\)。以 \(u_n=\frac1n,\ v_n=\frac1{n+1}\) 比较，点距趋零，而 \(|\frac1{u_n}-\frac1{v_n}|=1\)。故商也不一定一致连续。`,
    guidance:'加减时给每个误差分一半，再取两个距离阈值的较小值。乘积可能因函数值本身无界而放大，商还可能因分母靠近零而放大；两个反例要分别验证原函数一致连续及分母非零。',
    variantDeferred:true,
    verification:'六版第 11 题两小问与标注五版资料印刷 170 页比较：资料仅覆盖第（1）问的和，差与第（2）问由本站补写；已检查两个反例的区间、函数值和分母。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:12']={
    type:'proof',
    statement:String.raw`证明：\(f(x)=\sqrt x\) 在 \([0,+\infty)\) 上一致连续。`,
    focus:'先按教材提示拼接闭区间与远端区间；也可用平方根差的统一估计。',
    reference:'华师大第六版上册 §4.2 一致连续定理、例 12 与习题第 12 题，印刷第 80—81 页（PDF 第 93—94 页）。',
    solutionSource:source+' 第 12 题题面一致；先按原题提示及参考解分区间，再写完整的直接估计。',
    solution:String.raw`在靠近零的闭段使用闭区间定理，在远段把根式差有理化，再由两段共用的端点拼接。

\(\sqrt x\) 在 \([0,1]\) 连续，故一致连续。对 \(x,y\ge1\)，有
\[
\begin{aligned}
&|\sqrt x-\sqrt y|\\
&=\tfrac{|x-y|}{\sqrt x+\sqrt y}\le\tfrac12|x-y|.
\end{aligned}
\]
所以 \(\sqrt x\) 在 \([1,\infty)\) 一致连续。上述区间共有端点 1。对任意 \(\varepsilon>0\)，用两段分别对应误差 \(\frac\varepsilon2\) 的阈值的最小值。两点若在同段，值差已小于 \(\frac\varepsilon2\)；若 \(x\le1\le y\)，则两点到 1 的距离都不超过 \(y-x\)，经 1 分成两个小于 \(\frac\varepsilon2\) 的值差。故 \(\sqrt x\) 在 \([0,\infty)\) 一致连续。

方法二（直接估计）：对任意 \(x,y\ge0\)，
\[
\begin{aligned}
&|x-y|\\
&=|\sqrt x-\sqrt y|(\sqrt x+\sqrt y)\\
&\ge|\sqrt x-\sqrt y|^2.
\end{aligned}
\]
任给 \(\varepsilon>0\)，取 \(\delta=\varepsilon^2\)。若 \(|x-y|<\delta\)，则
\[
\begin{aligned}
&|\sqrt x-\sqrt y|^2<\varepsilon^2,\\
&|\sqrt x-\sqrt y|<\varepsilon.
\end{aligned}
\]
由定义得证；该估计在 \(x=y=0\) 时也成立，不需要除以零。`,
    exam:String.raw`\(\sqrt x\) 在 \([0,1]\) 连续，故一致连续。对 \(x,y\ge1\)，有
\[
\begin{aligned}
&|\sqrt x-\sqrt y|\\
&=\tfrac{|x-y|}{\sqrt x+\sqrt y}\le\tfrac12|x-y|.
\end{aligned}
\]
所以 \(\sqrt x\) 在 \([1,\infty)\) 一致连续。上述区间共有端点 1。对任意 \(\varepsilon>0\)，用两段分别对应误差 \(\frac\varepsilon2\) 的阈值的最小值。两点若在同段，值差已小于 \(\frac\varepsilon2\)；若 \(x\le1\le y\)，则两点到 1 的距离都不超过 \(y-x\)，经 1 分成两个小于 \(\frac\varepsilon2\) 的值差。故 \(\sqrt x\) 在 \([0,\infty)\) 一致连续。`,
    guidance:'区间无界，不能直接使用闭区间定理。按提示分成靠近 0 的闭区间和远端；远端有理化后分母有统一正下界。直接法则把根式差的平方压到 \(|x-y|\) 以下，一次控制整个区间。',
    variantDeferred:true,
    verification:'六版第 12 题与标注五版答案第 12 题及两种方法已对照；检查端点 0、拼接点 1、直接法零分母情形。题面、解答与练习已逐题复核。'
  };
})();
