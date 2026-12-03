(() => {
  const R = String.raw;
  const answerPages = ['197','198','198','198–199','199','199','199','199','200'];
  function add(n, type, focus, statement, solution, exam, guidance, variant, variantSolution) {
    const page = n === 1 ? '114' : n === 2 ? '114–115' : '115';
    const pdf = page.split('–').map(value => Number(value)+13).join('–');
    window.REVIEW_SOLUTIONS['5.total:exercise:' + n] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference:'华师大《数学分析》第六版上册第五章总练习第 '+n+' 题，印刷第 '+page+' 页（PDF 第 '+pdf+' 页）。',
      solutionSource:'对照答案资料第五章总练习印刷第 '+answerPages[n-1]+' 页，并复算全部条件与步骤。',
      variantSource:'自编，用于复习本题的定义、构造或公式。',
      verification:'题面、答案资料与数学步骤已逐题核对。'
    };
  }

  add(1,'proof','分式线性函数的高阶导数',
    R`在 \(cx+d\ne0\) 时，设 \(y=\frac{ax+b}{cx+d}\)，记 \(D=\begin{vmatrix}a&b\\c&d\end{vmatrix}\)。证明 (1) \(y'=\frac D{(cx+d)^2}\)；(2) \(y^{(n)}=\frac{(-1)^{n+1}n!c^{n-1}D}{(cx+d)^{n+1}}\)（\(n\ge1\)）。`,
    R`商法则计算的一阶导数，其分子化为常数。后续每次只需对一次式的负幂求导。

（1）在 \(q=cx+d\ne0\) 处，商法则给
\[\begin{aligned}
q^2y'&=a(cx+d)-c(ax+b)\\
&=ad-bc=D.
\end{aligned}\]
故 \(y'=\tfrac D{(cx+d)^2}\)。

（2）若 \(c\ne0\)，以（1）作归纳起点。若第 \(n\) 阶公式成立，则由 \(q'=c\) 得
\[\begin{aligned}
y^{(n+1)}
&=(-1)^{n+1}n!c^{n-1}D\\
&\quad\cdot[-(n+1)c](cx+d)^{-n-2}\\
&=\tfrac{(-1)^{n+2}(n+1)!c^nD}{(cx+d)^{n+2}}.
\end{aligned}\]
这正是 \(n+1\) 的公式。由归纳，公式对每个正整数 \(n\) 成立。若 \(c=0\)，定义域要求 \(d\ne0\)，此时 \(y=\tfrac ad x+\tfrac bd\)，一阶导为 \(\tfrac ad\)，二阶及以上均为 0，与通式的前后两种情形相符。`,
    R`（1）在 \(q=cx+d\ne0\) 处，商法则给
\[\begin{aligned}
q^2y'&=a(cx+d)-c(ax+b)\\
&=ad-bc=D.
\end{aligned}\]
故 \(y'=\tfrac D{(cx+d)^2}\)。

（2）若 \(c\ne0\)，以（1）作归纳起点。若第 \(n\) 阶公式成立，则由 \(q'=c\) 得
\[\begin{aligned}
y^{(n+1)}
&=(-1)^{n+1}n!c^{n-1}D\\
&\quad\cdot[-(n+1)c](cx+d)^{-n-2}\\
&=\tfrac{(-1)^{n+2}(n+1)!c^nD}{(cx+d)^{n+2}}.
\end{aligned}\]
这正是 \(n+1\) 的公式。由归纳，公式对每个正整数 \(n\) 成立。若 \(c=0\)，定义域要求 \(d\ne0\)，此时 \(y=\tfrac ad x+\tfrac bd\)，一阶导为 \(\tfrac ad\)，二阶及以上均为 0，与通式的前后两种情形相符。`,
    '分子中含 x 的部分会抵消。高阶求导再使用同一条链式递推。',
    R`设 \(y=\frac{2x-k}{3x+1}\)。何时该函数在定义域内的二阶导数恒为零？求其余情形的六阶导数。`,
    R`行列式常数为 \(2+3k\)，故恒为零当且仅当 \(k=-\frac23\)。否则六阶为 \(-\frac{6!\,3^5(2+3k)}{(3x+1)^7}\)。`);

  add(2,'proof','尖点与无界差商',
    R`证明 (1) \(f(x)=x^{\frac23}\)，(2) \(f(x)=|\ln|x-1||\) 都在 0 不可导。`,
    R`两题都用定义检查零点。一个差商左右无界，另一个差商左右收敛到不同的有限值。

（1）实数幂 \(x^{\frac23}=(\sqrt[3]x)^2\)，且 \(f(0)=0\)。若 \(h\ne0\)，
\[
\tfrac{f(h)-f(0)}h=\tfrac1{\sqrt[3]h}.
\]
这在 \(h\to0^-\) 时趋于 \(-\infty\)，在 \(h\to0^+\) 时趋于 \(+\infty\)，故 \(f'(0)\) 不存在。

（2）有 \(f(0)=0\)。当 \(0<|h|<1\)，\(|h-1|=1-h\)。因 \(\ln(1-h)\sim-h\)，
\[
\tfrac{f(h)-f(0)}h
=\tfrac{|\ln(1-h)|}{|h|}\tfrac{|h|}{h}.
\]
前因子趋于 1，后因子的左右极限分别为 \(-1,1\)。故左右导数分别为 \(-1,1\)，\(f'(0)\) 不存在。`,
    R`（1）实数幂 \(x^{\frac23}=(\sqrt[3]x)^2\)，且 \(f(0)=0\)。若 \(h\ne0\)，
\[
\tfrac{f(h)-f(0)}h=\tfrac1{\sqrt[3]h}.
\]
这在 \(h\to0^-\) 时趋于 \(-\infty\)，在 \(h\to0^+\) 时趋于 \(+\infty\)，故 \(f'(0)\) 不存在。

（2）有 \(f(0)=0\)。当 \(0<|h|<1\)，\(|h-1|=1-h\)。因 \(\ln(1-h)\sim-h\)，
\[
\tfrac{f(h)-f(0)}h
=\tfrac{|\ln(1-h)|}{|h|}\tfrac{|h|}{h}.
\]
前因子趋于 1，后因子的左右极限分别为 \(-1,1\)。故左右导数分别为 \(-1,1\)，\(f'(0)\) 不存在。`,
    '先用导数定义。绝对值对数可在局部利用符号或基本等价无穷小。',
    R`设 \(F(x)=(\ln(1+x))^2|\ln(1+x)|\)（\(x>-1\)）。求 \(F'(0)\)，并解释为何内层的绝对值尖点在此处没有妨碍。`,
    R`\(F(0)=0,\ F(x)=|\ln(1+x)|^3\sim|x|^3\)，差商的绝对值趋于 0，故 \(F'(0)=0\)。三次量级经除以 \(x\) 后仍趋于 0。`);

  add(3,'proof','指定可导点或不可导点',
    R`给定实数 \(a_1,\ldots,a_n\)。(1) 构造一个连续函数，只在这些点不可导。(2) 构造一个只在这些点可导的函数。`,
    R`第一问让指定点各出现一个尖点。第二问用二重零点压住振荡，使指定点的差商趋零。

先合并重复点，以下设 \(a_1,\ldots,a_n\) 互异。

（1）令 \(F(x)=\sum_{k=1}^n|x-a_k|\)。它是有限个连续函数之和，故全轴连续。若 \(x\) 不等于任何 \(a_k\)，每项均在该点可导，故 \(F\) 可导。在 \(a_j\)，令
\[
H(x)=\sum_{k\ne j}|x-a_k|.
\]
因 \(a_j\ne a_k\)，\(H\) 在 \(a_j\) 可导。项 \(|x-a_j|\) 在 \(a_j\) 的左、右导数为 \(-1,1\)，从而
\[\begin{aligned}
F'_-(a_j)&=H'(a_j)-1,\\
F'_+(a_j)&=H'(a_j)+1.
\end{aligned}\]
二者不等，所以恰在给定各点不可导。

（2）令 \(P(x)=\prod_{k=1}^n(x-a_k)^2\)，令 \(G(x)=P(x)\mathbf1_{\mathbb Q}(x)\)，其中 \(\mathbf1_{\mathbb Q}\) 在有理点取 1，在无理点取 0。在 \(a_j\)，\(G(a_j)=0\)，且 \(P(x)=(x-a_j)^2 Q_j(x)\)，其中 \(Q_j\) 为多项式，在 \(a_j\) 附近有界。故
\[
\begin{aligned}
&\left|\tfrac{G(a_j+h)-G(a_j)}h\right|\\
&\le |h|\,|Q_j(a_j+h)|\to0.
\end{aligned}
\]
所以 \(G'(a_j)=0\)。在其余点 \(x_0\)，\(P(x_0)>0\)。用有理数与无理数各取趋于 \(x_0\) 的序列，函数值分别趋于 \(P(x_0)\) 和 0，故 \(G\) 不连续，也不可导。`,
    R`先合并重复点，以下设 \(a_1,\ldots,a_n\) 互异。

（1）令 \(F(x)=\sum_{k=1}^n|x-a_k|\)。它是有限个连续函数之和，故全轴连续。若 \(x\) 不等于任何 \(a_k\)，每项均在该点可导，故 \(F\) 可导。在 \(a_j\)，令
\[
H(x)=\sum_{k\ne j}|x-a_k|.
\]
因 \(a_j\ne a_k\)，\(H\) 在 \(a_j\) 可导。项 \(|x-a_j|\) 在 \(a_j\) 的左、右导数为 \(-1,1\)，从而
\[\begin{aligned}
F'_-(a_j)&=H'(a_j)-1,\\
F'_+(a_j)&=H'(a_j)+1.
\end{aligned}\]
二者不等，所以恰在给定各点不可导。

（2）令 \(P(x)=\prod_{k=1}^n(x-a_k)^2\)，令 \(G(x)=P(x)\mathbf1_{\mathbb Q}(x)\)，其中 \(\mathbf1_{\mathbb Q}\) 在有理点取 1，在无理点取 0。在 \(a_j\)，\(G(a_j)=0\)，且 \(P(x)=(x-a_j)^2 Q_j(x)\)，其中 \(Q_j\) 为多项式，在 \(a_j\) 附近有界。故
\[
\begin{aligned}
&\left|\tfrac{G(a_j+h)-G(a_j)}h\right|\\
&\le |h|\,|Q_j(a_j+h)|\to0.
\end{aligned}
\]
所以 \(G'(a_j)=0\)。在其余点 \(x_0\)，\(P(x_0)>0\)。用有理数与无理数各取趋于 \(x_0\) 的序列，函数值分别趋于 \(P(x_0)\) 和 0，故 \(G\) 不连续，也不可导。`,
    '只让指定点出现尖点；或让处处不连续的因子仅在指定点被二阶零点压平。',
    R`构造一个函数，只在 \(x=0,1\) 可导，并满足 \(F'(0)=2,\ F'(1)=-1\)。`,
    R`取 \(P(x)=2x-\frac32x^2\)，令 \(F(x)=P(x)+x^2(x-1)^2\mathbf1_{\mathbb Q}(x)\)。第二项在 0、1 导数为 0，其余各点不连续；加连续的 \(P\) 后这些不连续点仍保留，而 \(P'(0)=2,\ P'(1)=-1\)。`);

  add(4,'proof','导数的奇偶性和周期性',
    R`证明：(1) 可导偶函数的导函数为奇函数；(2) 可导奇函数的导函数为偶函数；(3) 可导周期函数的导函数仍为周期函数。`,
    R`对称性与周期性都是定义域上成立的函数恒等式。求导时要保留 \(x\mapsto -x\) 的负号。

（1）在对称定义域上，偶函数满足 \(f(-x)=f(x)\)。两边可导，由链式法则 \(-f'(-x)=f'(x)\)。故 \(f'\) 为奇函数。

（2）在对称定义域上，奇函数满足 \(f(-x)=-f(x)\)。两边可导，由链式法则 \(-f'(-x)=-f'(x)\)，所以 \(f'(-x)=f'(x)\)。故 \(f'\) 为偶函数。

（3）设 \(T>0\) 为 \(f\) 的周期。在定义域上 \(f(x+T)=f(x)\)，两边对 \(x\) 求导，有
\[
f'(x+T)\cdot1=f'(x).
\]
故 \(T\) 是导函数的一个周期。`,
    R`（1）在对称定义域上，偶函数满足 \(f(-x)=f(x)\)。两边可导，由链式法则 \(-f'(-x)=f'(x)\)。故 \(f'\) 为奇函数。

（2）在对称定义域上，奇函数满足 \(f(-x)=-f(x)\)。两边可导，由链式法则 \(-f'(-x)=-f'(x)\)，所以 \(f'(-x)=f'(x)\)。故 \(f'\) 为偶函数。

（3）设 \(T>0\) 为 \(f\) 的周期。在定义域上 \(f(x+T)=f(x)\)，两边对 \(x\) 求导，有
\[
f'(x+T)\cdot1=f'(x).
\]
故 \(T\) 是导函数的一个周期。`,
    '把对称关系写成恒等式。周期性只需指出一个周期。',
    R`若二阶可导的 \(f\) 满足 \(f(x+T)=-f(x)\) 且 \(T>0\)，证明 \(f'\)、\(f''\) 均有周期 \(2T\)。`,
    R`依次求导得 \(f'(x+T)=-f'(x)\) 和 \(f''(x+T)=-f''(x)\)。连续平移两次即恢复原值，所以 \(2T\) 是二者的周期。`);

  add(5,'judgement','可导性的逆推与反例',
    R`每问判断正误，成立时证明，错误时举反例。(1) \(f=\varphi+\psi\) 在 \(x_0\) 可导，能否推出两个加数可导？(2) 若 \(\varphi\) 可导而 \(\psi\) 不可导，能否断定和不可导？(3) \(f=\varphi\psi\) 可导，能否推出两个因子可导？(4) 若 \(\varphi\) 可导而 \(\psi\) 不可导，能否断定积不可导？所有判断均在 \(x_0\) 处。`,
    R`加法可用减法还原加数。乘法中，一个因子在考察点为零时，乘积可以消去另一个因子的尖点。

令 \(h=x-x_0\)。函数 \(|h|\) 在 \(x_0\) 的左右差商分别为 \(-1\) 与 1，故不可导。

（1）错。取 \(\varphi(x)=|h|,\ \psi(x)=-|h|\)。两个加数都不可导，而和恒为零，可导。

（2）对。若 \(\varphi+\psi=f\) 也在 \(x_0\) 可导，则 \(\psi=f-\varphi\) 是两个可导函数的差，从而可导，与假设矛盾。因此和不可导。

（3）错。取 \(\varphi(x)=\psi(x)=|h|\)，因子均不可导，但积为 \(|h|^2=h^2\)，在 \(x_0\) 可导。

（4）错。取 \(\varphi(x)=h,\ \psi(x)=|h|\)。前者可导，后者不可导，而积在 \(x_0\) 的差商为 \(\tfrac{h|h|-0}h=|h|\to0\)，故积可导。`,
    '',
    '加法可用减法恢复一个加数。乘法若要反推需能除以已知可导的非零因子。',
    R`判断并说明理由：若 \(\varphi\) 在 \(x_0\) 可导且 \(\varphi(x_0)\ne0\)，则 \(\varphi\psi\) 在该点可导当且仅当 \(\psi\) 在该点可导。`,
    R`正确。若 \(\psi\) 可导，乘积可导。若乘积可导，\(\varphi\) 在该点连续且非零，故在其邻域非零。将 \(\psi\) 写为可导的积函数除以 \(\varphi\)，用商法则得可导。`);

  add(6,'mixed','绝对值乘连续因子的一侧导数',
    R`设 \(\varphi\) 在 \(a\) 连续，\(f(x)=|x-a|\varphi(x)\)。求 \(f'_-(a)\)、\(f'_+(a)\)，并给出 \(f'(a)\) 存在的条件。`,
    R`绝对值因子除以增量后只留下符号。剩余的因子在两侧均可由连续性取相同的极限。

\(f(a)=0\)，对 \(h\ne0\) 有
\[
\tfrac{f(a+h)-f(a)}h
=\tfrac{|h|}h\varphi(a+h).
\]
当 \(h\to0^-\)，由 \(\varphi\) 在 \(a\) 连续得 \(f'_-(a)=-\varphi(a)\)。当 \(h\to0^+\)，得 \(f'_+(a)=\varphi(a)\)。双侧导数存在当且仅当左、右导数相等，即 \(\varphi(a)=0\)。这时 \(f'(a)=0\)。`,
    R`\(f(a)=0\)，对 \(h\ne0\) 有
\[
\tfrac{f(a+h)-f(a)}h
=\tfrac{|h|}h\varphi(a+h).
\]
当 \(h\to0^-\)，由 \(\varphi\) 在 \(a\) 连续得 \(f'_-(a)=-\varphi(a)\)。当 \(h\to0^+\)，得 \(f'_+(a)=\varphi(a)\)。双侧导数存在当且仅当左、右导数相等，即 \(\varphi(a)=0\)。这时 \(f'(a)=0\)。`,
    '直接约去增量的绝对值部分。连续性负责给剩下的因子取极限。',
    R`令 \(F(x)=|x|u(x)+xv(x)\)，其中 \(u,v\) 在 0 连续。求两侧导数，并指出何时可导。`,
    R`\(F(0)=0\)，差商为 \(\frac{|x|}xu(x)+v(x)\)。故左导数为 \(v(0)-u(0)\)，右导数为 \(v(0)+u(0)\)。当且仅当 \(u(0)=0\) 时可导，此时导数为 \(v(0)\)。`);

  add(7,'calculation','同一函数的嵌套与乘积',
    R`设 \(f\) 可导。求 (1) \(y=f(e^x)e^{f(x)}\)，(2) \(y=f(f(f(x)))\) 的导数。`,
    R`乘积先分成两个可导因子。三重复合从内向外给变量记号，能看清每个导数的代入点。

（1）在 \(x\) 与 \(e^x\) 均落在 \(f\) 的可导域时，令 \(u=f(e^x),\ v=e^{f(x)}\)，则
\[\begin{aligned}
u'&=e^xf'(e^x),\\
v'&=e^{f(x)}f'(x).
\end{aligned}\]
故
\[\begin{aligned}
y'&=u'v+uv'\\
&=e^{f(x)}[e^xf'(e^x)+f(e^x)f'(x)] .
\end{aligned}\]

（2）令 \(u=f(x),\ v=f(u)\)，则 \(y=f(v)\)。在这三层均可求导的点，
\[
\begin{aligned}
u'&=f'(x),\quad v'=f'(u)u',\\
y'&=f'(v)v'.
\end{aligned}
\]
回代得 \(y'=f'(f(f(x)))\,f'(f(x))\,f'(x)\)。`,
    R`（1）在 \(x\) 与 \(e^x\) 均落在 \(f\) 的可导域时，令 \(u=f(e^x),\ v=e^{f(x)}\)，则
\[\begin{aligned}
u'&=e^xf'(e^x),\\
v'&=e^{f(x)}f'(x).
\end{aligned}\]
故
\[\begin{aligned}
y'&=u'v+uv'\\
&=e^{f(x)}[e^xf'(e^x)+f(e^x)f'(x)] .
\end{aligned}\]

（2）令 \(u=f(x),\ v=f(u)\)，则 \(y=f(v)\)。在这三层均可求导的点，
\[
\begin{aligned}
u'&=f'(x),\quad v'=f'(u)u',\\
y'&=f'(v)v'.
\end{aligned}
\]
回代得 \(y'=f'(f(f(x)))\,f'(f(x))\,f'(x)\)。`,
    '导函数需要代入每层的实际输入。乘积法则先分成两项，再分别链式求导。',
    R`若 \(f(0)=1,\ f(1)=2,\ f'(0)=2,\ f'(1)=3,\ f'(2)=4\)，求 \(F(x)=f(f(f(x)))+f(e^x)\) 在 0 的导数。`,
    R`三重嵌套部分贡献 \(f'(2)f'(1)f'(0)=24\)。第二项在 0 的导数为 \(f'(1)\cdot1=3\)。和为 27。`);

  add(8,'mixed','复合求导及两个分量同时为零',
    R`设 \(\varphi,\psi\) 可导，求：(1) \(\sqrt{\varphi(x)^2+\psi(x)^2}\)；(2) \(\arctan\frac{\varphi(x)}{\psi(x)}\)；(3) \(\log_{\varphi(x)}\psi(x)\)（\(\varphi,\psi>0,\ \varphi\ne1\)）的导数。`,
    R`三个小问各有不同的定义条件。第一问在两个分量同为零时，平方根公式的分母为零，须改用差商。

（1）令 \(S=\varphi^2+\psi^2\)。若 \(S>0\)，则 \(S'=2\varphi\varphi'+2\psi\psi'\)，链式法则给
\[
y'=\tfrac{\varphi\varphi'+\psi\psi'}{\sqrt{\varphi^2+\psi^2}} .
\]
若 \(\varphi(a)=\psi(a)=0\)，则 \(y(a)=0\)。由两个分量可导，
\[\begin{aligned}
\tfrac{y(a+h)}{|h|}
&=\sqrt{\bigl(\tfrac{\varphi(a+h)}h\bigr)^2+
         \bigl(\tfrac{\psi(a+h)}h\bigr)^2}\\
&\longrightarrow L=\sqrt{\varphi'(a)^2+\psi'(a)^2}.
\end{aligned}\]
再乘 \(\tfrac{|h|}{h}\)，左、右差商分别趋于 \(-L,L\)。所以可导当且仅当 \(\varphi'(a)=\psi'(a)=0\)，此时 \(y'(a)=0\)。

（2）在 \(\psi\ne0\) 的原定义域，令 \(u=\tfrac\varphi\psi\)，则 \(u'=\tfrac{\varphi'\psi-\varphi\psi'}{\psi^2}\)。于是
\[
y'=\tfrac{u'}{1+u^2}
=\tfrac{\varphi'\psi-\varphi\psi'}{\varphi^2+\psi^2}.
\]

（3）在 \(\varphi,\psi>0,\ \varphi\ne1\) 时，令 \(p=\ln\psi,\ q=\ln\varphi\ne0\)。有 \(p'=\tfrac{\psi'}\psi,\ q'=\tfrac{\varphi'}\varphi\)。由换底与商法则，
\[
y'=\tfrac{p'q-pq'}{q^2}
=\tfrac{\tfrac{\psi'}\psi\ln\varphi-\ln\psi\,\tfrac{\varphi'}\varphi}{(\ln\varphi)^2}.
\]`,
    R`（1）令 \(S=\varphi^2+\psi^2\)。若 \(S>0\)，则 \(S'=2\varphi\varphi'+2\psi\psi'\)，链式法则给
\[
y'=\tfrac{\varphi\varphi'+\psi\psi'}{\sqrt{\varphi^2+\psi^2}} .
\]
若 \(\varphi(a)=\psi(a)=0\)，则 \(y(a)=0\)。由两个分量可导，
\[\begin{aligned}
\tfrac{y(a+h)}{|h|}
&=\sqrt{\bigl(\tfrac{\varphi(a+h)}h\bigr)^2+
         \bigl(\tfrac{\psi(a+h)}h\bigr)^2}\\
&\longrightarrow L=\sqrt{\varphi'(a)^2+\psi'(a)^2}.
\end{aligned}\]
再乘 \(\tfrac{|h|}{h}\)，左、右差商分别趋于 \(-L,L\)。所以可导当且仅当 \(\varphi'(a)=\psi'(a)=0\)，此时 \(y'(a)=0\)。

（2）在 \(\psi\ne0\) 的原定义域，令 \(u=\tfrac\varphi\psi\)，则 \(u'=\tfrac{\varphi'\psi-\varphi\psi'}{\psi^2}\)。于是
\[
y'=\tfrac{u'}{1+u^2}
=\tfrac{\varphi'\psi-\varphi\psi'}{\varphi^2+\psi^2}.
\]

（3）在 \(\varphi,\psi>0,\ \varphi\ne1\) 时，令 \(p=\ln\psi,\ q=\ln\varphi\ne0\)。有 \(p'=\tfrac{\psi'}\psi,\ q'=\tfrac{\varphi'}\varphi\)。由换底与商法则，
\[
y'=\tfrac{p'q-pq'}{q^2}
=\tfrac{\tfrac{\psi'}\psi\ln\varphi-\ln\psi\,\tfrac{\varphi'}\varphi}{(\ln\varphi)^2}.
\]`,
    '平方根的真数为零时回到定义。变底数对数先写成自然对数的商。',
    R`取 \(\varphi(x)=x^2,\ \psi(x)=\sin^2x\)。判定 \(F(x)=\sqrt{\varphi(x)^2+\psi(x)^2}\) 在 0 是否可导，并求导数。`,
    R`两分量在 0 均为 0，且都为 \(O(x^2)\)。故 \(F(x)=O(x^2)\)，差商趋于 0，\(F'(0)=0\)。`);

  add(9,'mixed','行列式逐行求导',
    R`设 \(D(x)=\det(f_{ij}(x))_{n\times n}\)，各元素均可导。证明 \(D'(x)\) 是依次把其中一行换为该行元素的导数所得到的 \(n\) 个行列式之和，并计算下列两个行列式的导数。

(1) \(\begin{vmatrix}x-1&1&2\\-3&x&3\\-2&-3&x+1\end{vmatrix}\)。

(2) \(\begin{vmatrix}x&x^2&x^3\\1&2x&3x^2\\0&2&6x\end{vmatrix}\)。`,
    R`用排列展开说明“每次只对一行求导”的原因。具体计算时，换行后优先沿稀疏行展开。若有两行相同，该行列式为零。

（行求导公式）以 \(\sigma\) 遍历 \(1,\ldots,n\) 的所有排列。行列式展开为有限和，所以能逐项求导：
\[
\begin{aligned}
&D(x)\\
&=\sum_\sigma \operatorname{sgn}(\sigma)
     \prod_{i=1}^n f_{i,\sigma(i)}(x),\\
&D'(x)=\sum_{k=1}^n S_k(x),\\
&S_k(x)=\sum_\sigma \operatorname{sgn}(\sigma)\\
&\qquad\qquad\cdot f'_{k,\sigma(k)}(x)
       \prod_{i\ne k}f_{i,\sigma(i)}(x).
\end{aligned}
\]
对固定的 \(k\)，\(S_k(x)\) 就是只把第 \(k\) 行换成其导数的行列式。对 \(k\) 求和即得结论。

（1）三行的导数依次为 \((1,0,0),(0,1,0),(0,0,1)\)。分别沿被替换行展开，得三项
\[\begin{aligned}
D_1&=x(x+1)+9,\\
D_2&=(x-1)(x+1)+4,\\
D_3&=(x-1)x+3.
\end{aligned}\]
故 \(F'(x)=D_1+D_2+D_3=3x^2+15\)。

（2）第一行的导数等于原第二行，第二行的导数等于原第三行。因此替换第一行或第二行的行列式各有两行相同，均为零。第三行的导数为 \((0,0,6)\)，沿它展开得
\[
\begin{aligned}
F'(x)&=6\begin{vmatrix}x&x^2\\1&2x\end{vmatrix}\\
&=6(2x^2-x^2)=6x^2.
\end{aligned}
\]`,
    R`（行求导公式）以 \(\sigma\) 遍历 \(1,\ldots,n\) 的所有排列。行列式展开为有限和，所以能逐项求导：
\[
\begin{aligned}
&D(x)\\
&=\sum_\sigma \operatorname{sgn}(\sigma)
     \prod_{i=1}^n f_{i,\sigma(i)}(x),\\
&D'(x)=\sum_{k=1}^n S_k(x),\\
&S_k(x)=\sum_\sigma \operatorname{sgn}(\sigma)\\
&\qquad\qquad\cdot f'_{k,\sigma(k)}(x)
       \prod_{i\ne k}f_{i,\sigma(i)}(x).
\end{aligned}
\]
对固定的 \(k\)，\(S_k(x)\) 就是只把第 \(k\) 行换成其导数的行列式。对 \(k\) 求和即得结论。

（1）三行的导数依次为 \((1,0,0),(0,1,0),(0,0,1)\)。分别沿被替换行展开，得三项
\[\begin{aligned}
D_1&=x(x+1)+9,\\
D_2&=(x-1)(x+1)+4,\\
D_3&=(x-1)x+3.
\end{aligned}\]
故 \(F'(x)=D_1+D_2+D_3=3x^2+15\)。

（2）第一行的导数等于原第二行，第二行的导数等于原第三行。因此替换第一行或第二行的行列式各有两行相同，均为零。第三行的导数为 \((0,0,6)\)，沿它展开得
\[
\begin{aligned}
F'(x)&=6\begin{vmatrix}x&x^2\\1&2x\end{vmatrix}\\
&=6(2x^2-x^2)=6x^2.
\end{aligned}
\]`,
    '每个求导项只替换一行。若两行相同，该项的行列式直接为零。',
    R`求 \(G(x)=\begin{vmatrix}1&x&x^2\\0&1&2x\\0&0&2\end{vmatrix}\) 的导数，并说明每个逐行求导项为何为零。`,
    R`第一行导数与第二行相同，第二行导数与第三行相同，第三行导数是零行，每项都为零。由上三角矩阵的对角元积，也可直接得 \(G(x)=2\)。`);
})();
