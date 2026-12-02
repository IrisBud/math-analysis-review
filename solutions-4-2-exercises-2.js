(() => {
  const q=window.REVIEW_SOLUTIONS;
  const source='参考文件名标注第五版的《教材习题详解》上册习题 4.2，印刷第 169 页（PDF 第 62 页）；已与华师大第六版完整题面对照，资料封面版次仍待独立确认。';
  q['4.2:exercise:5']={
    type:'proof',
    statement:String.raw`设 \(f(x)=\sin x\)，
\[
g(x)=\begin{cases}x-\pi,&x\le0,\\x+\pi,&x>0.\end{cases}
\]
证明：复合函数 \(f\circ g\) 在 \(x=0\) 处连续，但 \(g\) 在 \(x=0\) 处不连续。`,
    focus:'复合函数的连续性不能反推出内层函数连续；通过分段代入检查点值与左右极限。',
    reference:'华师大第六版上册 §4.1 连续性定义与 §4.2 复合函数，习题 4.2 第 5 题，印刷第 81 页（PDF 第 94 页）。',
    solutionSource:source,
    solution:String.raw`虽然内层在零处跳跃，但在外层使用周期等式后，两个分支合成同一个连续表达式。

当 \(x\le0\) 时，\((f\circ g)(x)=\sin(x-\pi)=-\sin x\)。当 \(x>0\) 时，\((f\circ g)(x)=\sin(x+\pi)=-\sin x\)。所以 \((f\circ g)(0)=0\)，且
\[
\lim_{x\to0}(f\circ g)(x)=0,
\]
它在 0 连续。另一方面，\(g(0)=-\pi\)，且
\[\begin{aligned}
g(0-)&=\lim_{x\to0^-}(x-\pi)=-\pi,\\
g(0+)&=\lim_{x\to0^+}(x+\pi)=\pi .
\end{aligned}\]
两个单侧极限不同，故 \(g\) 在 0 不连续。`,
    exam:String.raw`当 \(x\le0\) 时，\((f\circ g)(x)=\sin(x-\pi)=-\sin x\)。当 \(x>0\) 时，\((f\circ g)(x)=\sin(x+\pi)=-\sin x\)。所以 \((f\circ g)(0)=0\)，且
\[
\lim_{x\to0}(f\circ g)(x)=0,
\]
它在 0 连续。另一方面，\(g(0)=-\pi\)，且
\[\begin{aligned}
g(0-)&=\lim_{x\to0^-}(x-\pi)=-\pi,\\
g(0+)&=\lim_{x\to0^+}(x+\pi)=\pi .
\end{aligned}\]
两个单侧极限不同，故 \(g\) 在 0 不连续。`,
    guidance:'先分别把两个分支代入外层函数，再观察正弦的周期性能否把它们化成同一式。对内层则单独比较左右极限；复合后连续并不自动消除内层本身的跳跃。',
    variantDeferred:true,
    verification:'华师大六版印刷 81 页及标注五版答案印刷 169 页对应；分支、点值和两侧极限经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:6']={
    type:'proof',
    statement:String.raw`设 \(f\) 在 \([a,+\infty)\) 上连续，且 \(\lim_{x\to+\infty}f(x)\) 存在。证明：\(f\) 在 \([a,+\infty)\) 上有界。又问：\(f\) 在该区间上必有最大值或最小值吗？`,
    focus:'有限区间与无穷远尾部拼接有界；分清“至少有一个最值”和“两个最值都存在”。',
    reference:'华师大第六版上册 §4.2 闭区间有界与最值定理、习题 4.2 第 6 题，印刷第 74、81 页（PDF 第 87、94 页）。',
    solutionSource:source+' 答案正文分别举例说明不一定同时取得最大值和最小值，并在归纳中指出至少取得其中一个；以下补全后一结论的证明。',
    solution:String.raw`尾部用有限极限来控制，前段用闭区间定理。若某点的函数值高过或低过尾部极限，就能把相应最值限制在一个闭区间。

设 \(L=\lim_{x\to+\infty}f(x)\in\mathbb R\)。取 \(A>a\)，使 \(x>A\) 时 \(|f(x)-L|<1\)，则 \(|f(x)|<|L|+1\)。因 \(f\) 在 \([a,A]\) 连续，该闭段上存在界 \(B\)。故整个区间上有 \(|f(x)|\le\max(B,|L|+1)\)。

若存在 \(u\) 使 \(f(u)>L\)，取 \(T>u\) 足够大，使 \(x>T\) 时
\[
f(x)<\tfrac12(f(u)+L)<f(u).
\]
闭区间 \([a,T]\) 上连续，故有一点 \(x_M\) 取得该闭段最大值，且 \(f(x_M)\ge f(u)\)。因此它也是全区间最大值。

若存在 \(v\) 使 \(f(v)<L\)，取 \(S>v\) 足够大，使 \(x>S\) 时
\[
f(x)>\tfrac12(f(v)+L)>f(v).
\]
在 \([a,S]\) 上取得最小值的点给出全区间最小值。

若既无这样的 \(u\)，也无这样的 \(v\)，则 \(f\equiv L\)。所以必有至少一种最值，但不保证两种俱有。在 \([a,\infty)\) 上，\(\frac1{1+x-a}\) 取最大值 1 而不取下确界 0。其相反数取最小值 \(-1\) 而不取上确界 0。`,
    exam:String.raw`设 \(L=\lim_{x\to+\infty}f(x)\in\mathbb R\)。取 \(A>a\)，使 \(x>A\) 时 \(|f(x)-L|<1\)，则 \(|f(x)|<|L|+1\)。因 \(f\) 在 \([a,A]\) 连续，该闭段上存在界 \(B\)。故整个区间上有 \(|f(x)|\le\max(B,|L|+1)\)。

若存在 \(u\) 使 \(f(u)>L\)，取 \(T>u\) 足够大，使 \(x>T\) 时
\[
f(x)<\tfrac12(f(u)+L)<f(u).
\]
闭区间 \([a,T]\) 上连续，故有一点 \(x_M\) 取得该闭段最大值，且 \(f(x_M)\ge f(u)\)。因此它也是全区间最大值。

若存在 \(v\) 使 \(f(v)<L\)，取 \(S>v\) 足够大，使 \(x>S\) 时
\[
f(x)>\tfrac12(f(v)+L)>f(v).
\]
在 \([a,S]\) 上取得最小值的点给出全区间最小值。

若既无这样的 \(u\)，也无这样的 \(v\)，则 \(f\equiv L\)。所以必有至少一种最值，但不保证两种俱有。在 \([a,\infty)\) 上，\(\frac1{1+x-a}\) 取最大值 1 而不取下确界 0。其相反数取最小值 \(-1\) 而不取上确界 0。`,
    guidance:'先把无限区间分成一个闭区间和一个足够远的尾部：前者由连续性控制，后者由极限控制。题目的“最大值或最小值”应先辨认成至少一个；若上确界比尾部极限大，取得接近上确界的值的点就被限制在有限闭区间内。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页与标注五版答案印刷第 169 页对照；参考资料归纳结论“至少一个最值”已补证，两个反例只说明不一定两者都取得。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:7']={
    type:'proof',
    statement:String.raw`若对任何充分小的 \(\varepsilon>0\)，\(f\) 在 \([a+\varepsilon,b-\varepsilon]\) 上连续，能否由此推出 \(f\) 在 \((a,b)\) 上连续？`,
    focus:'开区间内任一点都可包含在某个较小闭区间的内部；注意“充分小”。',
    reference:'华师大第六版上册 §4.1 点的连续性、§4.2 习题第 7 题，印刷第 81 页（PDF 第 94 页）。',
    solutionSource:source,
    solution:String.raw`每个开区间内点都可以放进题设的某个闭区间内部，连续性便可用该点附近的同一段函数判断。

可以。由题意存在 \(\varepsilon_0>0\)，使所有充分小的 \(0<\varepsilon<\varepsilon_0\) 对应的闭区间上 \(f\) 连续。任取 \(c\in(a,b)\)，选择
\[
0<\varepsilon<\min\{\varepsilon_0,c-a,b-c\}.
\]
则 \(a+\varepsilon<c<b-\varepsilon\)，所以 \(c\) 的一个完整邻域包含在该闭区间内。按该闭区间上的连续性，\(\lim_{x\to c}f(x)=f(c)\)。因为 \(c\) 任意，\(f\) 在 \((a,b)\) 连续。`,
    exam:String.raw``,
    guidance:'先固定开区间里的一个点，再让闭区间两端的收缩量小于它到两个端点的距离。这样该点落在某个已知连续的闭区间内部，不需要一次选一个闭区间覆盖整个开区间。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页与标注五版答案印刷第 169 页对照；充分小范围及内点条件经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:8']={
    type:'calculation',
    statement:String.raw`求极限：
（1）\(\displaystyle\lim_{x\to\frac\pi4}(\pi-x)\tan x\)；
（2）\(\displaystyle\lim_{x\to1^+}\frac{x\sqrt{1+2x}-\sqrt{x^2-1}}{x+1}\)。`,
    focus:'连续函数四则运算及根式的单侧定义域；计算前检查分母非零。',
    reference:'华师大第六版上册 §4.2 连续函数运算与习题 4.2 第 8 题，印刷第 73、81 页（PDF 第 86、94 页）。',
    solutionSource:source,
    solution:String.raw`每问先核对定义域和分母，再分别计算各因子的极限。第二问从右侧趋近。

（1）\(\cos\frac\pi4=\frac{\sqrt2}{2}\ne0\)，故 \(\tan x\) 在该点连续。由乘积极限，
\[
\begin{aligned}
&\lim_{x\to\frac\pi4}(\pi-x)\tan x\\
&=(\pi-\tfrac\pi4)\tfrac{\sin(\frac\pi4)}{\cos(\frac\pi4)}\\
&=\tfrac{3\pi}{4}.
\end{aligned}
\]

（2）在 \(x>1\) 时，\(1+2x>0,\ x^2-1>0,\ x+1\ne0\)。当 \(x\to1^+\) 时，
\[\begin{aligned}
x\sqrt{1+2x}&\to\sqrt3,\\
\sqrt{x^2-1}&\to0,\qquad x+1\to2 .
\end{aligned}\]
由差和商的极限法则，所求为 \(\frac{\sqrt3-0}{2}=\frac{\sqrt3}2\)。`,
    exam:String.raw`（1）\(\cos\frac\pi4=\frac{\sqrt2}{2}\ne0\)，故 \(\tan x\) 在该点连续。由乘积极限，
\[
\begin{aligned}
&\lim_{x\to\frac\pi4}(\pi-x)\tan x\\
&=(\pi-\tfrac\pi4)\tfrac{\sin(\frac\pi4)}{\cos(\frac\pi4)}\\
&=\tfrac{3\pi}{4}.
\end{aligned}
\]

（2）在 \(x>1\) 时，\(1+2x>0,\ x^2-1>0,\ x+1\ne0\)。当 \(x\to1^+\) 时，
\[\begin{aligned}
x\sqrt{1+2x}&\to\sqrt3,\\
\sqrt{x^2-1}&\to0,\qquad x+1\to2 .
\end{aligned}\]
由差和商的极限法则，所求为 \(\frac{\sqrt3-0}{2}=\frac{\sqrt3}2\)。`,
    guidance:'可直接代入之前，先检查函数是否在所趋向的一侧有定义、分母极限是否非零。第二问中的 \(\sqrt{x^2-1}\) 决定要按题目给出的右侧趋近处理。',
    variantDeferred:true,
    verification:'华师大六版印刷第 81 页两个小问与标注五版答案印刷第 169 页对照；第一问切线分母、第二问单侧根式及分母经首轮检查。题面、解答与练习已逐题复核。'
  };
})();
