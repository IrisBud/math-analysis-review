(() => {
  const q=window.REVIEW_SOLUTIONS;
  const source='参考文件名标注第五版的《教材习题详解》上册习题 4.2，印刷第 167—168 页（PDF 第 60—61 页）；已逐项核对第六版题面，资料封面版次仍待独立确认。';
  q['4.2:exercise:1']={
    type:'classification',
    statement:String.raw`讨论复合函数 \(f\circ g\) 与 \(g\circ f\) 的连续性，设：
（1）\(f(x)=\operatorname{sgn}x\)，\(g(x)=1+x^2\)；
（2）\(f(x)=\operatorname{sgn}x\)，\(g(x)=(1-x^2)x\)。`,
    focus:'分别计算两种复合顺序，按符号分段并检查分段点的左右极限与点值。',
    reference:'华东师范大学《数学分析》第六版上册 §4.1 间断点与 §4.2 复合连续，习题 4.2 第 1 题，印刷第 81 页（PDF 第 94 页）。',
    solutionSource:source,
    solution:String.raw`先求出两种复合的实际表达式，再用各自的分段限值判定连续性。

（1）对任意实数 \(x\)，\(1+x^2>0\)，所以
\[(f\circ g)(x)=1.\]
它在全实轴上连续。又因为 \(\operatorname{sgn}0=0\)、当 \(x\ne0\) 时 \((\operatorname{sgn}x)^2=1\)，
\[
(g\circ f)(x)=
\begin{cases}1,&x=0,\\2,&x\ne0.\end{cases}
\]
在零处极限为 2，点值为 1，故 0 为可去间断点，其他点处连续。

（2）由 \(g(x)=x(1-x)(1+x)\)，可得
\[
\operatorname{sgn}g(x)=
\begin{cases}
1,&x<-1,\\
-1,&-1<x<0,\\
1,&0<x<1,\\
-1,&x>1,\\
0,&x\in\{-1,0,1\}.
\end{cases}
\]
故 \(f\circ g\) 在 \(-1,0,1\) 的左右极限各为相反的两个有限值，均为跳跃间断点，其他点处函数局部恒定、连续。对另一种复合，\(f(x)\in\{-1,0,1\}\)，这三个数都是 \(g\) 的零点，所以 \(g\circ f\equiv0\)，处处连续。`,
    exam:String.raw`（1）对任意实数 \(x\)，\(1+x^2>0\)，所以
\[(f\circ g)(x)=1.\]
它在全实轴上连续。又因为 \(\operatorname{sgn}0=0\)、当 \(x\ne0\) 时 \((\operatorname{sgn}x)^2=1\)，
\[
(g\circ f)(x)=
\begin{cases}1,&x=0,\\2,&x\ne0.\end{cases}
\]
在零处极限为 2，点值为 1，故 0 为可去间断点，其他点处连续。

（2）由 \(g(x)=x(1-x)(1+x)\)，可得
\[
\operatorname{sgn}g(x)=
\begin{cases}
1,&x<-1,\\
-1,&-1<x<0,\\
1,&0<x<1,\\
-1,&x>1,\\
0,&x\in\{-1,0,1\}.
\end{cases}
\]
故 \(f\circ g\) 在 \(-1,0,1\) 的左右极限各为相反的两个有限值，均为跳跃间断点，其他点处函数局部恒定、连续。对另一种复合，\(f(x)\in\{-1,0,1\}\)，这三个数都是 \(g\) 的零点，所以 \(g\circ f\equiv0\)，处处连续。`,
    guidance:'复合顺序不能交换，先分别写出“先输入谁、再代入谁”。符号函数的间断行为取决于内层是否过零、如何变号；第二问先找三个零点并标出各区间符号，再检验零点左右两侧。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页两小问与标注五版答案印刷第 167—168 页逐项对照；分段符号、三处左右极限及复合顺序经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:2']={
    type:'proof',
    statement:String.raw`设 \(f,g\) 在 \(x_0\) 处连续，证明：
（1）若 \(f(x_0)>g(x_0)\)，则存在 \(U(x_0;\delta)\)，在该邻域上 \(f(x)>g(x)\)；
（2）若在某个去心邻域 \(U^\circ(x_0;\delta)\) 上有 \(f(x)>g(x)\)，则 \(f(x_0)\ge g(x_0)\)。`,
    focus:'差函数的连续性与局部保号；极限保序只能保证非严格不等式。',
    reference:'华师大第六版上册 §4.2 定理 4.3—4.4 与习题 4.2 第 2 题，印刷第 73、81 页（PDF 第 86、94 页）。',
    solutionSource:source,
    solution:String.raw`把两函数比较化成差函数的正负。连续函数在去心邻域内严格正时，取极限只保证非负。

设 \(h=f-g\)。由函数和差的连续性，\(h\) 在 \(x_0\) 连续。

（1）若 \(h(x_0)>0\)，取误差 \(\frac12h(x_0)>0\)。存在 \(\delta>0\)，当 \(|x-x_0|<\delta\) 时，
\[
h(x)>h(x_0)-\tfrac12h(x_0)>0.
\]
故该邻域内 \(f(x)>g(x)\)。

（2）若在某去心邻域内 \(h(x)>0\)，由极限保不等式，
\[
h(x_0)=\lim_{x\to x_0}h(x)\ge0.
\]
所以 \(f(x_0)\ge g(x_0)\)。点值等号可以发生，例如 \(f(x)=(x-x_0)^2,\ g(x)=0\)。`,
    exam:String.raw`设 \(h=f-g\)。由函数和差的连续性，\(h\) 在 \(x_0\) 连续。

（1）若 \(h(x_0)>0\)，取误差 \(\frac12h(x_0)>0\)。存在 \(\delta>0\)，当 \(|x-x_0|<\delta\) 时，
\[
h(x)>h(x_0)-\tfrac12h(x_0)>0.
\]
故该邻域内 \(f(x)>g(x)\)。

（2）若在某去心邻域内 \(h(x)>0\)，由极限保不等式，
\[
h(x_0)=\lim_{x\to x_0}h(x)\ge0.
\]
所以 \(f(x_0)\ge g(x_0)\)。点值等号可以发生，例如 \(f(x)=(x-x_0)^2,\ g(x)=0\)。`,
    guidance:'把两个函数的比较改写成一个差函数的符号问题。第一问从点上的严格正值推出附近仍为正；第二问向中心取极限时严格正数可能趋于零，所以只能保证大于或等于。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页两小问与标注五版答案印刷第 168 页对照；局部保号、去心条件及非严格结论经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:3']={
    type:'proof',
    statement:String.raw`设 \(f,g\) 在区间 \(I\) 上连续，记 \(F(x)=\max\{f(x),g(x)\}\)、\(G(x)=\min\{f(x),g(x)\}\)。证明 \(F,G\) 都在 \(I\) 上连续。`,
    focus:'最大最小值公式、绝对值连续性和连续函数的四则运算。',
    reference:'华师大第六版上册第一章总练习第 1 题与 §4.2 四则运算；习题 4.2 第 3 题，印刷第 81 页（PDF 第 94 页）。',
    solutionSource:source,
    solution:String.raw`先用绝对值表达最大值、最小值。两种大小关系和相等情形都包含在公式里。

对每个 \(x\in I\)，若 \(f(x)\ge g(x)\)，则 \(|f-g|=f-g\)，两式 \(\frac12(f+g\pm|f-g|)\) 分别等于 \(f,g\)。若 \(f(x)<g(x)\)，则 \(|f-g|=g-f\)，两式分别等于 \(g,f\)。故
\[\begin{aligned}
F(x)&=\tfrac12(f+g+|f-g|),\\
G(x)&=\tfrac12(f+g-|f-g|).
\end{aligned}\]
在 \(I\) 上，\(f\pm g\) 连续，\(|f-g|\) 由绝对值保持连续，故 \(F,G\) 均在 \(I\) 上连续。`,
    exam:String.raw`对每个 \(x\in I\)，若 \(f(x)\ge g(x)\)，则 \(|f-g|=f-g\)，两式 \(\frac12(f+g\pm|f-g|)\) 分别等于 \(f,g\)。若 \(f(x)<g(x)\)，则 \(|f-g|=g-f\)，两式分别等于 \(g,f\)。故
\[\begin{aligned}
F(x)&=\tfrac12(f+g+|f-g|),\\
G(x)&=\tfrac12(f+g-|f-g|).
\end{aligned}\]
在 \(I\) 上，\(f\pm g\) 连续，\(|f-g|\) 由绝对值保持连续，故 \(F,G\) 均在 \(I\) 上连续。`,
    guidance:'直接按 \(f(x)\) 与 \(g(x)\) 的大小分段时，交点附近可能来回改变次序。最大最小值公式把分段统一为绝对值；绝对值连续性处理了大小相等的点。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页与标注五版答案印刷第 168 页对照；相等点、绝对值和公式经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:4']={
    type:'proof',
    statement:String.raw`设 \(f\) 为 \(\mathbb R\) 上的连续函数，常数 \(c>0\)，记
\[
F(x)=\begin{cases}-c,&f(x)<-c,\\f(x),&|f(x)|\le c,\\c,&f(x)>c.\end{cases}
\]
证明 \(F\) 在 \(\mathbb R\) 上连续。`,
    focus:'将截断函数改写成绝对值或最大最小值，自动处理两个接合值。',
    reference:'华师大第六版上册 §4.2 连续函数四则运算与习题 4.2 第 4 题，印刷第 73、81 页（PDF 第 86、94 页）。',
    solutionSource:source+' 以下展开答案的绝对值方法，并完整列出最大最小值形式。',
    solution:String.raw`把截断式写成连续的绝对值表达式。逐段核对时，分界值也必须代入。

令 \(u=f(x)\)。当 \(u<-c\) 时，\(|u+c|-|u-c|=-(u+c)+(u-c)=-2c\)。当 \(-c\le u\le c\) 时，该差为 \((u+c)-(c-u)=2u\)。当 \(u>c\) 时，该差为 \((u+c)-(u-c)=2c\)。因此三段统一为
\[
\begin{aligned}
&2F(x)\\
&=|f(x)+c|-|f(x)-c|.
\end{aligned}
\]
两绝对值项连续，差的常数倍也连续，故 \(F\) 在 \(\mathbb R\) 上连续。

方法二（最大最小值）：对每个 \(x\)，逐段可验证
\[
F(x)=\max\{-c,\min\{c,f(x)\}\}
\]
常函数 \(-c,c\) 和 \(f\) 均连续，先用上一题的结论得到 \(\min\{c,f(x)\}\) 连续，再得 \(F\) 连续。`,
    exam:String.raw`令 \(u=f(x)\)。当 \(u<-c\) 时，\(|u+c|-|u-c|=-(u+c)+(u-c)=-2c\)。当 \(-c\le u\le c\) 时，该差为 \((u+c)-(c-u)=2u\)。当 \(u>c\) 时，该差为 \((u+c)-(u-c)=2c\)。因此三段统一为
\[
\begin{aligned}
&2F(x)\\
&=|f(x)+c|-|f(x)-c|.
\end{aligned}
\]
两绝对值项连续，差的常数倍也连续，故 \(F\) 在 \(\mathbb R\) 上连续。`,
    guidance:'分段函数的切换条件是 \(f(x)\) 是否越过两个阈值。把“压在区间内”的操作改写为绝对值或先取最小、再取最大，就能一次处理两个接合值，不必遗漏边界等号。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页与标注五版答案印刷第 168 页对照；检查三段公式、两个边界与两种方法。题面、解答与练习已逐题复核。'
  };
})();
