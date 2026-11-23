(() => {
  const q=window.REVIEW_SOLUTIONS;
  const source='参考文件名标注第五版的《教材习题详解》上册习题 4.2 第 13—16 题，印刷第 170—171 页（PDF 第 63—64 页）；完整题面已与第六版对照，资料封面版次仍待独立确认。';
  q['4.2:exercise:13']={
    type:'proof',
    statement:String.raw`证明：\(f(x)=x^2\) 在 \([a,b]\) 上一致连续，但在 \((-\infty,+\infty)\) 上不一致连续。`,
    focus:'闭区间一致连续定理与一致连续定义的否定；固定误差，按任意 δ 构造远处两点。',
    reference:'华师大第六版上册 §4.2 一致连续定理、例 9 和习题第 13 题，印刷第 78、80、82 页（PDF 第 91、93、95 页）。',
    solutionSource:source,
    solution:String.raw`\(x^2\) 在闭区间 \([a,b]\) 上连续，由一致连续定理，它在该闭区间一致连续。

在全实轴上，固定 \(\varepsilon_0=1\)。任给 \(\delta>0\)，取
\[
x=\frac1\delta+1,\qquad y=x+\frac\delta2.
\]
则 \(|y-x|=\frac\delta2<\delta\)，但
\[
|y^2-x^2|=\delta x+\frac{\delta^2}{4}
=1+\delta+\frac{\delta^2}{4}>1=\varepsilon_0.
\]
因此对这个固定误差，不存在适用于全实轴的统一 \(\delta\)，故 \(x^2\) 在 \(\mathbb R\) 上不一致连续。`,
    exam:String.raw`\(x^2\) 在闭区间 \([a,b]\) 上连续，故一致连续。取 \(\varepsilon_0=1\)，对任意 \(\delta>0\) 令 \(x=\frac1\delta+1\)、\(y=x+\frac\delta2\)，则
\[
|x-y|=\frac\delta2<\delta,\qquad |y^2-x^2|=1+\delta+\frac{\delta^2}{4}>1.
\]
故 \(x^2\) 在全实轴不一致连续。`,
    guidance:'闭区间内可以直接核对定理条件；全实轴无界，不能套用该定理。远处平方函数变化快，所以给定点距上限后，把两点共同移得足够远，就能固定住至少为 1 的函数值差。',
    variantDeferred:true,
    verification:'六版第 13 题与标注五版答案印刷第 170 页已对照；反例的固定误差、任意 δ 和严格距离经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:14']={
    type:'proof',
    statement:String.raw`设函数 \(f\) 在区间 \(I\) 上满足利普希茨（Lipschitz）条件：存在常数 \(L>0\)，对任意 \(x',x''\in I\) 都有
\[
|f(x')-f(x'')|\le L|x'-x''|.
\]
证明 \(f\) 在 \(I\) 上一致连续。`,
    focus:'由统一线性估计直接构造 δ，注意 L 为与两点无关的固定正数。',
    reference:'华师大第六版上册 §4.2 一致连续定义与习题第 14 题，印刷第 78、82 页（PDF 第 91、95 页）。',
    solutionSource:source,
    solution:String.raw`任给 \(\varepsilon>0\)，由题设固定常数 \(L>0\)，取
\[
\delta=\frac\varepsilon L>0.
\]
对任意 \(x',x''\in I\)，若 \(|x'-x''|<\delta\)，则
\[
|f(x')-f(x'')|\le L|x'-x''|<L\delta=\varepsilon.
\]
所选 \(\delta\) 对整个区间内任意两点有效，故 \(f\) 在 \(I\) 一致连续。`,
    exam:String.raw`任给 \(\varepsilon>0\)，取 \(\delta=\frac\varepsilon L\)。对任意 \(x',x''\in I\)，若 \(|x'-x''|<\delta\)，则
\[
|f(x')-f(x'')|\le L|x'-x''|<L\delta=\varepsilon.
\]
故 \(f\) 在 \(I\) 一致连续。`,
    guidance:'题设已把函数值差统一压在点距的 L 倍以下。要让这个上界小于 ε，只需将点距限制在 ε 除以 L 以下；这里同一个 L 必须对整个区间有效。',
    variantDeferred:true,
    verification:'六版第 14 题与标注五版答案印刷第 171 页对照；固定 L、全区间两点与 δ 选取经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:15']={
    type:'proof',
    statement:String.raw`证明：\(\sin x\) 在 \((-\infty,+\infty)\) 上一致连续。`,
    focus:'和差化积和 \(|\sin t|\le|t|\) 给出全实轴统一的点距估计。',
    reference:'华师大第六版上册 §3.1 例 4、§4.2 一致连续定义与习题第 15 题，印刷第 45、78、82 页（PDF 第 58、91、95 页）。',
    solutionSource:source,
    solution:String.raw`对任意 \(x,y\in\mathbb R\)，由和差化积及 \(|\sin t|\le|t|\)，
\[
|\sin x-\sin y|
=2\left|\cos\frac{x+y}{2}\sin\frac{x-y}{2}\right|
\le2\left|\sin\frac{x-y}{2}\right|\le|x-y|.
\]
任给 \(\varepsilon>0\)，取 \(\delta=\varepsilon\)。任意两点满足 \(|x-y|<\delta\) 时，便有 \(|\sin x-\sin y|<\varepsilon\)。所以 \(\sin x\) 在全实轴一致连续。`,
    exam:String.raw`由和差化积，任意 \(x,y\in\mathbb R\) 有
\[
|\sin x-\sin y|\le2\left|\sin\frac{x-y}{2}\right|\le|x-y|.
\]
任给 \(\varepsilon>0\)，取 \(\delta=\varepsilon\)，即可由定义得到一致连续。`,
    guidance:'不要分别在每个点选择邻域；要找与点的位置无关的估计。和差化积把差转成“点距的一半”的正弦，再由正弦的绝对值不超过自变量绝对值完成控制。',
    variantDeferred:true,
    verification:'六版第 15 题与标注五版答案印刷第 171 页对照；统一估计和 δ 经首轮检查。题面、解答与练习已逐题复核。'
  };
  q['4.2:exercise:16']={
    type:'proof',
    statement:String.raw`设函数 \(f\) 满足第 6 题的条件。证明：\(f\) 在 \([a,+\infty)\) 上一致连续。`,
    focus:'有限极限统一控制远端；闭区间一致连续控制有限部分，并处理两点跨越分界的情况。',
    reference:'华师大第六版上册 §4.2 一致连续定理、习题第 6、16 题，印刷第 80—82 页（PDF 第 93—95 页）。',
    solutionSource:source+' 第六题条件为半无限区间连续且无穷远处存在有限极限；以下补出跨分界点的统一 δ。',
    solution:String.raw`设 \(f(x)\to L\)（\(x\to+\infty\)）。任给 \(\varepsilon>0\)，由有限极限存在，取 \(M>a\)，使当 \(x>M\) 时
\[
|f(x)-L|<\frac\varepsilon2.
\]
\(f\) 在闭区间 \([a,M+1]\) 连续，故在该区间一致连续；存在 \(\delta_1>0\)，使区间内两点距离小于 \(\delta_1\) 时函数值差小于 \(\varepsilon\)。取
\[
\delta=\min\{1,\delta_1\}.
\]
任取 \(x,y\ge a\) 且 \(|x-y|<\delta\)。若 \(x,y>M\)，则
\[
|f(x)-f(y)|\le|f(x)-L|+|f(y)-L|<\varepsilon.
\]
否则至少一点不超过 \(M\)；由于两点距离小于 1，另一点也小于 \(M+1\)。两点都属于 \([a,M+1]\)，由所选 \(\delta_1\) 同样得到 \(|f(x)-f(y)|<\varepsilon\)。因此 \(f\) 在 \([a,+\infty)\) 一致连续。`,
    exam:String.raw`设 \(f(x)\to L\)。任给 \(\varepsilon>0\)，取 \(M>a\) 使 \(x>M\) 时 \(|f(x)-L|<\frac\varepsilon2\)。由 \(f\) 在闭区间 \([a,M+1]\) 一致连续，取对应 \(\delta_1>0\)，令 \(\delta=\min\{1,\delta_1\}\)。

若两点均大于 \(M\)，它们的函数值差由三角不等式小于 \(\varepsilon\)；否则当点距小于 \(\delta\) 时两点都位于 \([a,M+1]\)，函数值差仍小于 \(\varepsilon\)。故 \(f\) 在整个半无限区间一致连续。`,
    guidance:'尾部每个函数值都靠近同一个 L，所以任意两个尾部函数值互相靠近；有限部分则用闭区间定理。多留出长度 1 的重叠区间，并要求点距小于 1，就能处理两个点分别落在分界两侧的情况。',
    variantDeferred:true,
    verification:'六版第 16 题及第 6 题的完整条件与标注五版答案印刷第 171 页对照；有限极限、尾部与跨界两点情况经首轮检查。题面、解答与练习已逐题复核。'
  };
})();

(() => {
  const q = window.REVIEW_SOLUTIONS;
  const R = String.raw;
  function add(n,focus,statement,solution,exam,guidance,source) {
    q['4.2:exercise:'+n]={type:'proof',focus,statement,solution,exam,guidance,
      reference:'华师大第六版上册 §4.2 习题，印刷第 82 页（PDF 第 95 页）。',
      solutionSource:source,verification:'第六版题面已对照，解答及练习已逐题复核。'};
  }
  const src=(n,p)=>'对照文件名标注第五版的答案资料习题 4.2 第 '+n+' 题，印刷第 '+p+' 页（PDF 第 '+(p-107)+' 页）。';
  function practice(n,variant,variantSolution) {
    Object.assign(q['4.2:exercise:'+n], {variant,variantSolution,
      variantSource:'自编，参照本题的关键条件。',variantDeferred:false});
  }
  const checks=['任意点距与固定误差','统一正的利普希茨常数与严格点距','和差化积与统一差估计','远端估计与跨界重叠区间'];
  for(let n=13;n<=16;n++){
    Object.assign(q['4.2:exercise:'+n],{
      solutionSource:src(n,n===13?170:171),
      verification:'第六版题面及对应答案资料已对照，已核算'+checks[n-13]+'及练习。'
    });
  }
  practice(13,R`设 \(h\) 在 \(\mathbb R\) 上一致连续。证明 \(g(x)=x^2+h(x)\) 不一致连续。`,
    R`若 \(g\) 一致连续，由习题 11 的差运算结论，\(g-h=x^2\) 也一致连续，与习题 13 矛盾。此处 \(h\) 不必有界，例如可以取 \(h(x)=x\)。`);
  practice(14,R`设 \(f:\mathbb R\to\mathbb R\)，存在 \(C>0\)，使任意 \(x,y\) 都满足 \(|f(x)-f(y)|\le C|x-y|^2\)。证明 \(f\) 是常值。`,
    R`任取 \(x<y\)，等分 \([x,y]\) 得分点 \(x_j=x+\frac jn(y-x)\)。由三角不等式，
\[|f(y)-f(x)|\le\sum_{j=1}^n C|x_j-x_{j-1}|^2=\frac{C(y-x)^2}{n}\longrightarrow0.\]
故任意两点函数值都相等。`);
  practice(15,R`构造点距趋于零但函数值差不趋于零的两列，证明 \(\cos(x^2)\) 在 \(\mathbb R\) 上不一致连续。`,
    R`取 \(x_n=\sqrt{2n\pi},\ y_n=\sqrt{(2n+1)\pi}\)。则
\[y_n-x_n=\frac{\pi}{\sqrt{(2n+1)\pi}+\sqrt{2n\pi}}\to0,\qquad \cos(x_n^2)-\cos(y_n^2)=2.\]
任给点距上限，充分靠后的点对满足该上限而函数值差恒为 2，故不一致连续。`);
  practice(16,R`设 \(f\) 在 \(\mathbb R\) 上连续，且 \(f(x)-x\) 在正、负无穷各有有限极限，两极限允许不同。证明 \(f\) 一致连续。`,
    R`记 \(g(x)=f(x)-x\)。给定 \(\varepsilon>0\)，选 \(M>1\) 使两侧尾部的 \(g\) 分别与各自极限相差小于 \(\frac{\varepsilon}{2}\)。在 \([-M-1,M+1]\) 用闭区间一致连续定理取误差 \(\varepsilon\) 对应的 \(\delta_0\)，令 \(\delta=\min\{1,\delta_0\}\)。点距小于 \(\delta\) 的两点若同在一侧尾部，函数值差由三角不等式小于 \(\varepsilon\)；否则都在扩大后的闭区间，两侧尾部之间的距离超过 1。故 \(g\) 一致连续，再与 \(x\mapsto x\) 相加即可。`);
  add(17,'介值定理与平移差',
    R`设 \(f\) 在 \([0,2a]\) 上连续，且 \(f(0)=f(2a)\)。证明存在 \(x_0\in[0,a]\)，使 \(f(x_0)=f(x_0+a)\)。`,
    R`若 \(a=0\)，取 \(x_0=0\)。若 \(a>0\)，令 \(H(x)=f(x+a)-f(x)\)，\(x\in[0,a]\)。由于两项在该区间有定义，\(H\) 连续，且
\[H(a)=f(2a)-f(a)=f(0)-f(a)=-H(0).\]
若 \(H(0)=0\)，取 \(x_0=0\)；否则两端异号，由介值定理得 \(H(x_0)=0\)。`,
    R`令 \(H(x)=f(x+a)-f(x)\)（\(x\in[0,a]\)）。由 \(H(a)=-H(0)\)，端点取零或由介值定理在内部取零。`,
    '先确定平移后仍在定义域的区间，再把等式转成连续函数的零点。',src(17,171));
  practice(17,R`设 \(a>0\)，\(f\) 在 \([0,2a]\) 连续。证明存在 \(x\in[0,a]\) 使 \(f(x+a)-f(x)=\frac{f(2a)-f(0)}2\)。`,
    R`令 \(H(x)=f(x+a)-f(x)\)。目标值是 \(H(0),H(a)\) 的平均，它介于两者之间，由介值定理可取到。`);
  add(18,'单调函数的值域缺口',
    R`设 \(f\) 为 \([a,b]\) 上的增函数，其值域为 \([f(a),f(b)]\)。证明 \(f\) 在 \([a,b]\) 上连续。`,
    R`若 \(a<c\le b\)，由单调性 \(L=f(c-0)=\sup_{a\le x<c}f(x)\le f(c)\)。若 \(L<f(c)\)，任取 \(L<y<f(c)\)。在 \(c\) 左边函数值不超过 \(L\)，在 \(c\) 及其右边又不小于 \(f(c)\)，故 \(y\) 属于题设值域却无原像，矛盾。因此左连续。

对于 \(a\le c<b\)，同理用 \(R=f(c+0)=\inf_{c<x\le b}f(x)\ge f(c)\) 排除 \(f(c)<R\)。这同时处理了两端点的单侧连续性。区间若退化为一点，结论直接成立。`,
    R`单调性给出有限的相应单侧极限。若 \(f(c-0)<f(c)\) 或 \(f(c)<f(c+0)\)，则其中间值都无法取得，与值域是整个区间矛盾。端点仅需考察在定义域内的一侧。`,
    '从跳跃留下的空隙中取一个值，用单调性排除它的全部原像。',src(18,171)+'本站补证端点。');
  practice(18,R`递减函数 \(f:[0,1]\to\mathbb R\) 的值域在 \([f(1),f(0)]\) 中稠密。证明 \(f\) 连续。`,
    R`令 \(g=-f\)。在任一点若 \(g\) 的一侧极限和点值不同，则二者之间是 \([g(0),g(1)]\) 内一个不含任何 \(g\) 值的开区间，与稠密性矛盾。端点只用区间内的一侧，所以 \(g\) 连续，\(f\) 也连续。`);
  add(19,'介值定理与有限平均',
    R`设 \(f\) 在 \([a,b]\) 上连续，\(x_1,\ldots,x_n\in[a,b]\)。证明存在 \(\xi\in[a,b]\) 使
\[f(\xi)=\frac1n\bigl(f(x_1)+\cdots+f(x_n)\bigr).\]`,
    R`在有限个 \(f(x_j)\) 中取最小值 \(m=f(x_i)\) 和最大值 \(M=f(x_k)\)。将 \(m\le f(x_j)\le M\) 逐项相加再除以 \(n\)，得到平均数在 \([m,M]\) 内。若等于某端值就取该点，否则在 \(x_i,x_k\) 所夹区间由介值定理选到所需点。`,
    R`样本函数值的平均数介于样本最小值与最大值之间，在取到这两个值的两点之间用介值定理即可。`,
    '平均的是函数值。可以先选样本的最小和最大函数值。',src(19,172));
  practice(19,R`设 \(f\) 在 \([a,b]\) 连续，且 \(f(p)<f(q)\)。证明每个正整数 \(n\ge2\) 都可选出 \(n\) 个互异点，使其函数值恰为从 \(f(p)\) 到 \(f(q)\) 的等差数列。`,
    R`令 \(v_j=f(p)+\frac{j}{n-1}(f(q)-f(p))\)，\(0\le j<n\)。每个 \(v_j\) 介于 \(f(p),f(q)\) 之间，介值定理保证可取到。由于这些值互异，其原像点也互异。`);
  add(20,'一致连续的分段拼接',
    R`证明 \(\cos\sqrt x\) 在 \([0,+\infty)\) 上一致连续。提示：按 \([0,1]\) 与 \([1,+\infty)\) 分段，依次估计余弦差与根式差。`,
    R`在 \([0,1]\) 上，函数连续，故一致连续。在 \([1,+\infty)\) 上，
\[|\cos\sqrt x-\cos\sqrt y|\le|\sqrt x-\sqrt y|
=\frac{|x-y|}{\sqrt x+\sqrt y}\le\frac{|x-y|}2.\]
尾部也一致连续。对任意 \(\varepsilon>0\)，在两段各取适用于误差 \(\frac\varepsilon2\) 的距离界，并取其最小值。若两点分居 1 两侧，到 1 的距离都不超过两点间距，可经过 1 分两次估计，合并得到小于 \(\varepsilon\)。

方法二：由习题 12 的全域估计 \(|\sqrt x-\sqrt y|\le\sqrt{|x-y|}\)，接上余弦差估计，直接取 \(\delta=\varepsilon^2\)。`,
    R`对 \(x,y\ge0\)，有 \(|\cos\sqrt x-\cos\sqrt y|\le\sqrt{|x-y|}\)。任给 \(\varepsilon>0\)，取 \(\delta=\varepsilon^2\) 即可。`,
    '按原书提示分段时，跨过接点的两点可以经过 1 作两次估计。',src(20,172)+'分段法补出跨界估计。');
  practice(20,R`设 \(g\) 在 \([0,+\infty)\) 满足 \(|g(u)-g(v)|\le3|u-v|\)。证明 \(g(\sqrt[3]x)\) 在该区间一致连续，并给出适用于误差 \(\varepsilon\) 的距离界。`,
    R`若 \(x\ge y\ge0\)，置 \(u=\sqrt[3]x,\ v=\sqrt[3]y\)。因 \(u^2+uv+v^2\ge(u-v)^2\)，得 \(x-y\ge(u-v)^3\)。交换两点也成立，故函数值差至多为 \(3\sqrt[3]{|x-y|}\)。取 \(\delta=(\frac\varepsilon3)^3\)。`);
  add(21,'一致连续的端点延拓',
    R`设 \(f\) 在有限开区间 \((a,b)\) 上连续。证明 \(f\) 在 \((a,b)\) 上一致连续的充要条件是 \(f(a+0)\)、\(f(b-0)\) 都存在且有限。`,
    R`若两个单侧极限存在且有限，以它们作端点值，扩充后的函数在 \([a,b]\) 连续，故一致连续，限制到 \((a,b)\) 仍一致连续。

反之，若 \(f\) 一致连续，任给 \(\varepsilon>0\) 取对应的 \(\delta>0\)。任取 \(x,y\in(a,\min\{a+\delta,b\})\)，均有 \(|x-y|<\delta\)，故 \(|f(x)-f(y)|<\varepsilon\)。由单侧极限的柯西准则，\(f(a+0)\) 存在且有限。在 \((\max\{a,b-\delta\},b)\) 作同样论证得到 \(f(b-0)\)。`,
    R`有有限端点极限时补成闭区间连续函数。反过来，一致连续保证每个端点内侧 \(\delta\) 距离内的任意两点函数值差小于 \(\varepsilon\)，由单侧柯西准则得两个有限极限。`,
    '必要性控制端点附近任意两点，充分性先补定义再用闭区间定理。',
    '所查答案资料印刷第 172 页（PDF 第 65 页）于习题 4.2 第 20 题后转入 4.3。本题独立解答。');
  practice(21,R`设 \(f\) 在 \((0,1)\) 上一致连续、处处为正，且 \(\inf_{0<x<1} f(x)=0\)。证明至少一个端点的单侧极限为 0，并举恰有一个端点极限为 0 的例子。`,
    R`由本题把 \(f\) 连续延拓到 \([0,1]\)。两端值非负，内部函数值又能任意接近 0，故闭区间最小值为 0。内部函数值严格为正，所以取得 0 的点必是端点。\(f(x)=x\) 的两端极限分别为 0 和 1。`);
})();
