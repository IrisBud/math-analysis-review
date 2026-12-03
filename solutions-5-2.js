(() => {
  const R = String.raw;
  const pages = ['100', '100', '100–101', '101', '101', '101', '101–102', '102', '102'];
  const answerPages = ['182–183', '183–184', '184–186', '186', '186', '186', '186–187', '187', '187'];
  const numbered = items => items.map((item, index) => '(' + (index + 1) + ') ' + item).join('\n\n');
  const math = expression => '\\(' + expression + '\\)';

  const display = expression => R`\[` + expression + R`\]`;
  const workings = {
    2: [
      [R`各项全轴可导，线性法则给 \((3x^2+2)'=3\cdot2x+0\)。`],
      [R`令 \(q=1+x+x^2=(x+\tfrac12)^2+\tfrac34>0\)。由商法则，
\[\begin{aligned}
q^2y'&=(-2x)q-(1-x^2)(1+2x)\\
&=-(1+4x+x^2).
\end{aligned}\]`],
      [R`对任意实指数 \(n\)，先在 \(x>0\) 计算 \((x^n+nx)'=(x^n)'+n(x)'\)。`, R`若 \(n=0\)，函数为常数，导数为 0。\(n=1\) 时全轴为 \(2x\)，导数为 2。其他正整数时公式在全轴成立，负整数时适用于 \(x\ne0\)。`],
      [R`原式要求 \(m\ne0,\ x>0\)。写成
\[
y=\tfrac1m x+mx^{-1}+2x^{\frac12}+2x^{-\frac12}.
\]
逐项用幂函数公式。`],
      [R`在 \(x>0\)，\((\log_3x)'=\tfrac1{x\ln3}\)。乘积法则给
\[
\begin{aligned}
&(x^3\log_3x)'\\
&=3x^2\log_3x+x^3\cdot\tfrac1{x\ln3}.
\end{aligned}
\]`],
      [R`两个因子在全轴可导。由乘积法则，
\[
\begin{aligned}
&(e^x\cos x)'\\
&=e^x\cos x+e^x(-\sin x).
\end{aligned}
\]`],
      [R`全轴上令 \(u=x^2+1,\ v=3x-1,\ w=1-x^3\)。代入 \(u'=2x,\ v'=3,\ w'=-3x^2\)，
\[
y'=u'vw+uv'w+uvw'.
\]`],
      [R`在 \(x\ne0,\ \cos x\ne0\)，用商法则得 \(x^2y'=x(\tan x)'-(\tan x)(x)'\)，其中 \((\tan x)'=\sec^2x\)。`],
      [R`设 \(q=1-\cos x\)。在 \(q\ne0\) 的点，由 \(q'=\sin x\)，商法则给 \(q^2y'=q-xq'\)。`],
      [R`要求 \(x>0,\ x\ne e\)。置 \(u=\ln x,\ u'=\tfrac1x\)。
\[
\begin{aligned}
&(1-u)^2 y'\\
&=u'(1-u)-(1+u)(-u')\\
&=2u'=\tfrac2x.
\end{aligned}
\]`],
      [R`在 \(x>0\)，两个因子都可导，分别有 \((\sqrt x+1)'=\tfrac1{2\sqrt x}\) 和 \((\arctan x)'=\tfrac1{1+x^2}\)。用乘积法则。`, R`另查 0。因 \(y(0)=0\)，取 \(h\to0^+\) 的右差商 \((1+\sqrt h)\tfrac{\arctan h}h\to1\)，所以右导数为 1。`],
      [R`令 \(q=\sin x+\cos x\)。在 \(q\ne0\) 时，
\[\begin{aligned}
q'&=\cos x-\sin x,\\
q^2y'&=2xq-(1+x^2)q'.
\end{aligned}\]`],
    ],
    3: [
      [R`当 \(|x|<1\)，令 \(S=\sqrt{1-x^2}>0\)，则 \(S'=-\tfrac xS\)。乘积法则给 \((xS)'=S-\tfrac{x^2}S=\tfrac{1-2x^2}S\)。`, R`在 \(x=1\)，取 \(x=1-h\)，\(h\downarrow0\)，左差商为 \(-\tfrac{(1-h)\sqrt{2h-h^2}}h\to-\infty\)。在 \(x=-1\)，取 \(x=-1+h\)，右差商为 \(\tfrac{(-1+h)\sqrt{2h-h^2}}h\to-\infty\)。两点均无有限的相应单侧导数。`],
      [R`全轴上取 \(u=x^2-1\)。有 \(u'=2x\) 和 \(y'=3u^2u'\)。`],
      [R`在 \(x\ne1\) 取 \(u=\tfrac{1+x^2}{1-x}\)。由商法则和链式法则，
\[\begin{aligned}
u'&=\tfrac{2x(1-x)+(1+x^2)}{(1-x)^2}\\
  &=\tfrac{1+2x-x^2}{(1-x)^2},\qquad
y'=3u^2u'.
\end{aligned}\]`],
      [R`须 \(\ln x>0\)，即 \(x>1\)。令 \(u=\ln x\)，则 \(u'=\tfrac1x\)，所以 \(y'=\tfrac{u'}u\)。`],
      [R`在 \(\sin x>0\) 时取 \(u=\sin x\)。将 \(u'=\cos x\) 代入 \(y'=\tfrac{u'}u\)。`],
      [R`令 \(u=(x+\tfrac12)^2+\tfrac34>0\)，则 \(u'=2x+1\)。将其代入由 \(\lg u=\tfrac{\ln u}{\ln10}\) 得到的 \(y'=\tfrac{u'}{u\ln10}\)。`],
      [R`令 \(S=\sqrt{1+x^2}>|x|\)。全轴上 \(x+S>0\)，且 \(S'=\tfrac xS\)。因而
\[
\tfrac{(x+S)'}{x+S}=\tfrac{S+x}{S(x+S)}=\tfrac1S.
\]`],
      [R`根式和对数真数要求 \(0<x\le1\)。在 \(0<x<1\) 令 \(S=\sqrt{1-x^2}\)。将真数的分子与分母同乘原分子，得到 \(y=\ln x-\ln(1+S)\)，从而
\[\begin{aligned}
y'&=\tfrac1x+\tfrac{x}{S(1+S)}\\
&=\tfrac{S(1+S)+x^2}{xS(1+S)}
=\tfrac{1+S}{xS(1+S)}.
\end{aligned}\]`, R`在 \(x=1\) 有 \(y(1)=0\)。若 \(h\downarrow0\)，
\[
\begin{aligned}
&y(1-h)=\ln(1-h)\\
&\quad-\ln(1+\sqrt{2h-h^2})\\
&\sim-\sqrt{2h}.
\end{aligned}
\]
除以 \(-h\) 后趋于 \(+\infty\)，故无有限左导数。`],
      [R`全轴上取 \(u=\sin x+\cos x\)，则 \(u'=\cos x-\sin x\)，代入 \(y'=3u^2u'\)。`],
      [R`全轴上设 \(v=4x,\ u=\cos v\)。由 \(v'=4\)，得 \(u'=-4\sin v\)，再用 \(y'=3u^2u'\)。`],
      [R`令 \(u=\sqrt{1+x^2}>0\)。全轴上 \(u'=\tfrac xu\)，代入 \(y'=\cos u\cdot u'\)。`],
      [R`令 \(v=x^2,\ u=\sin v\)。全轴上 \(v'=2x,\ u'=\cos v\cdot v'\)，再代入 \(y'=3u^2u'\)。`],
      [R`当 \(|x|>1\)，\(u=\tfrac1x\) 满足 \(|u|<1\) 且 \(u'=-\tfrac1{x^2}\)。代入
\[\begin{aligned}
y'&=\tfrac{u'}{\sqrt{1-u^2}},\\
\sqrt{1-u^2}&=\tfrac{\sqrt{x^2-1}}{|x|}.
\end{aligned}\]`, R`当 \(x=1+h\)（\(h>0\)），令 \(v=\tfrac\pi2-y\)，则 \(1-\cos v=\tfrac h{1+h}\sim h\)，故 \(v\sim\sqrt{2h}\)，右差商 \(-\tfrac vh\to-\infty\)。当 \(x=-1-h\)，令 \(v=y+\tfrac\pi2\)，也有 \(1-\cos v=\tfrac h{1+h}\)，故左差商 \(\tfrac{v}{-h}\to-\infty\)。两端均无有限的相应单侧导数。`],
      [R`全轴令 \(u=\arctan(x^3)\)，则 \(u'=\tfrac{3x^2}{1+x^6}\)，用 \(y'=2uu'\)。`],
      [R`取 \(u=\tfrac{1+x}{1-x}\)，则 \(x\ne1,\ u'=\tfrac2{(1-x)^2}\)。因而
\[
y'=-\tfrac{u'}{1+u^2}=-\tfrac2{(1-x)^2+(1+x)^2}.
\]`],
      [R`当 \(\cos x\ne0\)，内层 \(u=\sin^2x<1\)，且 \(u'=2\sin x\cos x\)。用 \(y'=\tfrac{u'}{\sqrt{1-u^2}}\)。`, R`在 \(a=\tfrac\pi2+k\pi\)，令 \(v=\tfrac\pi2-y(a+h)\ge0\)。因
\[
\begin{aligned}
&1-\cos v=1-\cos^2h\\
&=\sin^2h\sim h^2,
\end{aligned}
\]
有 \(v\sim\sqrt2|h|\)。差商为 \(-\tfrac vh\)，左右极限分别为 \(\sqrt2\) 和 \(-\sqrt2\)，故不可导。`],
      [R`全轴上令 \(u=x+1\)。由 \(u'=1\)，原函数导数是 \(e^u u'\)。`],
      [R`令 \(u=\sin x\)。全轴有 \((2^u)'=2^u\ln2\cdot u'\)，其中 \(u'=\cos x\)。`],
      [R`对 \(x>0\)，有 \(y>0\) 且 \(\ln y=\sin x\ln x\)。求导得到
\[
\tfrac{y'}y=\cos x\ln x+\tfrac{\sin x}x.
\]
乘回 \(y\)。`],
      [R`对 \(x>0\) 令 \(u=x^x=e^{x\ln x}\)，则 \(u'=u(1+\ln x)\)。又 \(y=x^u>0\)，故 \(\ln y=u\ln x\)。由乘积法则，\(\tfrac{y'}y=u'\ln x+\tfrac ux\)。乘回 \(y\)，代入 \(u,u'\)。`],
      [R`两个因子在全轴可导。相乘求导，
\[
\begin{aligned}
&(e^{-x}\sin2x)'\\
&=-e^{-x}\sin2x+2e^{-x}\cos2x.
\end{aligned}
\]`],
      [R`在 \(x>0\) 记 \(r=\sqrt x,\ s=\sqrt{x+r}\)。依次求导有
\[
r'=\tfrac1{2r},\quad s'=\tfrac{1+r'}{2s},\quad
y'=\tfrac{1+s'}{2\sqrt{x+s}}.
\]`, R`在 0 有 \(y(0)=0\)。对 \(h>0\)，因 \(\sqrt{h+\sqrt h}\ge h^{\frac14}\)，得 \(y(h)\ge h^{\frac18}\)。故右差商 \(\tfrac{y(h)}h\ge h^{-\frac78}\to+\infty\)。`],
      [R`令 \(u=\sin x,\ v=\sin u,\ y=\sin v\)。全轴上 \(u'=\cos x,\ v'=\cos u\,u'\)，以及 \(y'=\cos v\,v'\)。`],
      [R`在 \(\sin x\ne0\) 时令 \(w=\tfrac{x}{\sin x}\)，另要求 \(\sin w\ne0\)。令 \(u=\tfrac{x}{\sin w}\)，则
\[\begin{aligned}
w'&=\tfrac{\sin x-x\cos x}{\sin^2x},\\
u'&=\tfrac{\sin w-x\cos w\,w'}{\sin^2w},\\
y'&=\cos u\cdot u'.
\end{aligned}\]`],
      [R`在所有底数 \(x-a_i>0\) 的区间，原式为正。取对数后逐项求导：
\[\begin{aligned}
\ln y&=\sum_{i=1}^n\alpha_i\ln(x-a_i),\\
\tfrac{y'}y&=\sum_{i=1}^n\tfrac{\alpha_i}{x-a_i}.
\end{aligned}\]`, R`若具体指数使一些负底数的实幂有定义且可导，就对非零各因子用 \(\ln|y|\) 得同式。若零底数属定义域，须按指数回到原式验证，例如各指数均为非负整数时可直接按多项式乘积求导。`],
      [R`须 \(D=a^2-b^2>0\)。令 \(q=a+b\sin x\)，因 \(|a|>|b|\)，有 \(q\ne0\)。以 \(u=\tfrac{a\sin x+b}{q}\) 记反正弦的真数，计算得
\[\begin{aligned}
u'&=\tfrac{D\cos x}{q^2},\\
1-u^2&=\tfrac{D\cos^2x}{q^2}.
\end{aligned}\]
在 \(\cos x\ne0\) 时，把 \(\sqrt{1-u^2}=\tfrac{\sqrt D|\cos x|}{|q|}\) 代入 \(y'=\tfrac{u'}{\sqrt D\sqrt{1-u^2}}\)。`, R`若 \(\cos x_0=0\)，记 \(s=\sin x_0\in\{-1,1\}\)，则 \(u(x_0)=s\)。令 \(v=\tfrac\pi2-s\arcsin(u(x_0+h))\ge0\)，有 \(v\to0\) 且 \(\sin v=\sqrt{1-u^2}=\tfrac{\sqrt D|\sin h|}{|q|}\)。因此 \(\tfrac v{|h|}\to\tfrac{\sqrt D}{|q(x_0)|}\)。由 \(y(x_0+h)-y(x_0)=-\tfrac{sv}{\sqrt D}\)，可知两个单侧差商极限符号相反，故 \(x_0\) 处不可导。`],
    ],
    8: [
      [R`全轴上令 \(u=\sinh x\)，则 \(u'=\cosh x\) 且 \((u^3)'=3u^2u'\)。`],
      [R`令 \(u=\sinh x\)。全轴上 \((\cosh u)'=\sinh u\cdot u'\)，其中 \(u'=\cosh x\)。`],
      [R`因 \(u=\cosh x>0\)，全轴有 \(y'=\tfrac{u'}u=\tfrac{\sinh x}{\cosh x}\)。`],
      [R`令 \(u=\tanh x\)。全轴上 \(\cosh x>0\)，所以有
\[
y'=\tfrac{u'}{1+u^2}=\tfrac1{(1+\tanh^2x)\cosh^2x}.
\]`],
    ],
  };

  function add(n, type, focus, statement, solution, exam, guidance, variant, variantSolution) {
    const page = pages[n - 1];
    const pdf = page.split('–').map(value => Number(value) + 13).join('–');
    window.REVIEW_SOLUTIONS['5.2:exercise:' + n] = {
      type, focus, statement, solution, exam, guidance, variant, variantSolution,
      reference: '华师大《数学分析》第六版上册 §5.2 习题 ' + n + '，印刷第 ' + page + ' 页（PDF 第 ' + pdf + ' 页）。',
      solutionSource: '对照题号对应的答案资料，印刷第 ' + answerPages[n - 1] + ' 页，并按第六版题面重新求导。',
      variantSource: '自编，围绕本题的求导结构。',
      verification:'题面、答案资料与数学步骤已逐题核对。'
    };
  }

  function calculations(n, focus, expressions, derivatives, explanations, guidance, variant, variantSolution) {
    const steps = derivatives.map((derivative, index) => {
      const [work, boundary] = workings[n][index];
      return work + '\n' + display("y'=" + derivative) + (boundary ? '\n'+boundary : '');
    });
    add(n, 'calculation', focus,
      '求下列函数的导数。\n\n' + numbered(expressions.map(expression => math('y=' + expression))),
      numbered(steps.map((step, index) => step + '\n' + explanations[index])),
      numbered(steps), guidance, variant, variantSolution);
  }

  add(1, 'calculation', '指定点求导与根式端点',
    R`求 (1) \(3x^4+2x^3+5\) 在 \(0,1\) 的导数，(2) \(\frac{x}{\cos x}\) 在 \(0,\pi\) 的导数，(3) \(\sqrt{1+\sqrt x}\) 在 \(0,1,4\) 的导数。`,
    R`用基本法则先得到内点的导数，再代入指定点。根式定义域左端点只能沿右侧验差商。

（1）由幂函数和线性法则，
\[
\begin{aligned}
f'(x)&=3\cdot4x^3+2\cdot3x^2\\
&=12x^3+6x^2.
\end{aligned}
\]
所以 \(f'(0)=0,\ f'(1)=18\)。

（2）在 \(\cos x\ne0\) 时，由商法则，
\[
\begin{aligned}
f'(x)&=\tfrac{\cos x-(x(-\sin x))}{\cos^2x}\\
&=\tfrac{\cos x+x\sin x}{\cos^2x}.
\end{aligned}
\]
在 0 和 \(\pi\) 分母均非零，代入得 \(f'(0)=1,\ f'(\pi)=-1\)。

（3）在 \(x>0\) 时，令 \(u=1+\sqrt x\)，则 \(u'=\tfrac1{2\sqrt x}\)。链式求导得
\[
f'(x)=\tfrac1{2\sqrt u}\,\tfrac1{2\sqrt x}
=\tfrac1{4\sqrt x\sqrt{1+\sqrt x}} .
\]
从而 \(f'(1)=\tfrac1{4\sqrt2}\)，\(f'(4)=\tfrac1{8\sqrt3}\)。在 \(x=0\) 时 \(f(0)=1\)。取 \(h>0\) 并有理化：
\[\begin{aligned}
\tfrac{f(h)-f(0)}h
&=\tfrac{\sqrt h}{h(\sqrt{1+\sqrt h}+1)}\\
&=\tfrac1{\sqrt h(\sqrt{1+\sqrt h}+1)}
\longrightarrow+\infty.
\end{aligned}\]
所以 0 没有有限的右导数。`,
    R`（1）由幂函数和线性法则，
\[
\begin{aligned}
f'(x)&=3\cdot4x^3+2\cdot3x^2\\
&=12x^3+6x^2.
\end{aligned}
\]
所以 \(f'(0)=0,\ f'(1)=18\)。

（2）在 \(\cos x\ne0\) 时，由商法则，
\[
\begin{aligned}
f'(x)&=\tfrac{\cos x-(x(-\sin x))}{\cos^2x}\\
&=\tfrac{\cos x+x\sin x}{\cos^2x}.
\end{aligned}
\]
在 0 和 \(\pi\) 分母均非零，代入得 \(f'(0)=1,\ f'(\pi)=-1\)。

（3）在 \(x>0\) 时，令 \(u=1+\sqrt x\)，则 \(u'=\tfrac1{2\sqrt x}\)。链式求导得
\[
f'(x)=\tfrac1{2\sqrt u}\,\tfrac1{2\sqrt x}
=\tfrac1{4\sqrt x\sqrt{1+\sqrt x}} .
\]
从而 \(f'(1)=\tfrac1{4\sqrt2}\)，\(f'(4)=\tfrac1{8\sqrt3}\)。在 \(x=0\) 时 \(f(0)=1\)。取 \(h>0\) 并有理化：
\[\begin{aligned}
\tfrac{f(h)-f(0)}h
&=\tfrac{\sqrt h}{h(\sqrt{1+\sqrt h}+1)}\\
&=\tfrac1{\sqrt h(\sqrt{1+\sqrt h}+1)}
\longrightarrow+\infty.
\end{aligned}\]
所以 0 没有有限的右导数。`,
    '先查看指定点是内点还是端点。端点只能从定义域允许的一侧取差商。',
    R`设 \(f(x)=\sqrt{4+\sqrt[3]x}\)。求 \(f'(8)\)，并判断 \(f\) 在 0 是否可导。`,
    R`\(f'(8)=\frac{1}{24\sqrt6}\)。0 处有理化后差商为 \(\frac{1}{h^{\frac23}(\sqrt{4+\sqrt[3]h}+2)}\to+\infty\)，所以不可导。`);

  calculations(2, '线性、乘积与商的求导', [
    R`3x^2+2`, R`\frac{1-x^2}{1+x+x^2}`, R`x^n+nx`,
    R`\frac{x}{m}+\frac{m}{x}+2\sqrt x+\frac2{\sqrt x}`, R`x^3\log_3x`,
    R`e^x\cos x`, R`(x^2+1)(3x-1)(1-x^3)`, R`\frac{\tan x}{x}`,
    R`\frac{x}{1-\cos x}`, R`\frac{1+\ln x}{1-\ln x}`, R`(\sqrt x+1)\arctan x`,
    R`\frac{1+x^2}{\sin x+\cos x}`
  ], [
    R`6x`, R`-\frac{1+4x+x^2}{(1+x+x^2)^2}`, R`nx^{n-1}+n`,
    R`\frac1m-\frac{m}{x^2}+\frac1{\sqrt x}-\frac1{x^{\frac32}}`,
    R`3x^2\log_3 x+\frac{x^2}{\ln3}`, R`e^x(\cos x-\sin x)`,
    R`2xvw+3uw-3x^2uv`,
    R`\frac{x\sec^2x-\tan x}{x^2}`,
    R`\frac{1-\cos x-x\sin x}{(1-\cos x)^2}`,
    R`\frac{2}{x(1-\ln x)^2}`,
    R`\frac{\arctan x}{2\sqrt x}+\frac{\sqrt x+1}{1+x^2}\quad(x>0)`,
    R`\frac{2xq-(1+x^2)q^\prime}{q^2}`
  ], [
    '逐项求导。', '分母恒正，商法则展开分子后合并同类项。',
    R`当 \(n=1\) 时直接得 2。按给定指数的实幂定义域使用幂的导数。`,
    R`在 \(x>0,\ m\ne0\)，根式两项可写为指数 \(\frac12,-\frac12\) 的幂。`,
    R`在 \(x>0\)，\((\log_3 x)'=\frac1{x\ln3}\)，再用乘积法则。`,
    '指数因子保持原形，余弦求导带负号。',
    '三个加项分别来自第一个、第二个、第三个因子的导数。',
    R`要求 \(x\ne0\) 且 \(\cos x\ne0\)，按商法则。`,
    R`当 \(\cos x\ne1\) 时按商法则，分母导数为 \(\sin x\)。`,
    R`在 \(x>0,\ x\ne e\)，商法则分子中的两个对数项抵消。`,
    R`内点按乘积法则。在 0，右差商 \((1+\sqrt h)\frac{\arctan h}{h}\to1\)，故右导数为 1。`,
    '原分母非零，分母求导为余弦减正弦。'
  ], '分数先找分母零点，复合的分子或分母求导后再套商法则。',
    R`给定 \(F(x)=\frac{(x^2+1)e^x}{x+1}\)，求 \(F'(0)\)，并确定这个函数在哪个点没有定义。`,
    R`分子在 0 的值与导数均为 1，分母在 0 的值与导数也都为 1。商法则给 \(F'(0)=1-1=0\)，且 \(F\) 在 \(x=-1\) 没有定义。`);

  calculations(3, '复合函数、幂指函数与定义域', [
    R`x\sqrt{1-x^2}`, R`(x^2-1)^3`, R`\left(\frac{1+x^2}{1-x}\right)^3`,
    R`\ln\ln x`, R`\ln\sin x`, R`\lg(x^2+x+1)`, R`\ln(x+\sqrt{1+x^2})`,
    R`\ln\frac{\sqrt{1+x}-\sqrt{1-x}}{\sqrt{1+x}+\sqrt{1-x}}`,
    R`(\sin x+\cos x)^3`, R`\cos^3(4x)`, R`\sin\sqrt{1+x^2}`,
    R`(\sin(x^2))^3`, R`\arcsin\frac1x`, R`(\arctan(x^3))^2`,
    R`\operatorname{arccot}\left(\frac{1+x}{1-x}\right)`, R`\arcsin(\sin^2x)`,
    R`e^{x+1}`, R`2^{\sin x}`, R`x^{\sin x}`, R`x^{x^x}`, R`e^{-x}\sin 2x`,
    R`\sqrt{x+\sqrt{x+\sqrt x}}`, R`\sin(\sin(\sin x))`,
    R`\sin\left(\frac{x}{\sin(\frac{x}{\sin x})}\right)`,
    R`\prod_{i=1}^{n}(x-a_i)^{\alpha_i}`,
    R`\frac{1}{\sqrt{a^2-b^2}}\arcsin\frac{a\sin x+b}{a+b\sin x}`
  ], [
    R`\frac{1-2x^2}{\sqrt{1-x^2}}`, R`6x(x^2-1)^2`,
    R`\frac{3(1+x^2)^2(1+2x-x^2)}{(1-x)^4}`, R`\frac1{x\ln x}`,
    R`\frac{\cos x}{\sin x}`, R`\frac{2x+1}{(x^2+x+1)\ln10}`,
    R`\frac1{\sqrt{1+x^2}}`, R`\frac1{x\sqrt{1-x^2}}`,
    R`3u^2(\cos x-\sin x)`, R`-12\cos^2(4x)\sin(4x)`,
    R`\frac{x\cos\sqrt{1+x^2}}{\sqrt{1+x^2}}`, R`6x\sin^2(x^2)\cos(x^2)`,
    R`-\frac1{|x|\sqrt{x^2-1}}`, R`\frac{6x^2\arctan(x^3)}{1+x^6}`,
    R`-\frac1{1+x^2}\quad(x\ne1)`, R`\frac{2\sin x\cos x}{\sqrt{1-\sin^4x}}`,
    R`e^{x+1}`, R`2^{\sin x}\ln2\cos x`,
    R`x^{\sin x}\left(\cos x\ln x+\frac{\sin x}{x}\right)`,
    R`x^{x^x}x^x\left((1+\ln x)\ln x+\frac1x\right)`,
    R`e^{-x}(2\cos 2x-\sin 2x)`,
    R`\frac{1+\frac{1+\frac1{2r}}{2s}}{2\sqrt{x+s}}`,
    R`\cos(\sin(\sin x))\cos(\sin x)\cos x`,
    R`\cos u\cdot\tfrac{\sin w-x\cos w\,w^\prime}{\sin^2w}`,
    R`y\sum_{i=1}^{n}\frac{\alpha_i}{x-a_i}`,
    R`\frac{\cos x}{|\cos x|\,|a+b\sin x|}`
  ], [
    R`在 \(|x|<1\)，合并乘积法则的两项。在任一端点，根式是到端点距离的平方根量级，乘上 \(x\) 后系数不为零，单侧差商绝对值趋于无穷。`,
    R`内层 \(x^2-1\) 的导数为 \(2x\)。`,
    R`\(x\ne1\)。内层商的导数为 \(\frac{1+2x-x^2}{(1-x)^2}\)，再乘外层三次幂的导数。`,
    R`定义域 \(x>1\)，以 \(\ln x\) 为内层。`,
    R`只在 \(\sin x>0\) 的区间求导。`,
    R`二次式恒正，\(\lg u=\frac{\ln u}{\ln10}\)。`,
    R`\(\sqrt{1+x^2}>|x|\)，对数真数恒正。分子 \(1+\frac{x}{\sqrt{1+x^2}}\) 中消去对数真数。`,
    R`定义域 \(0<x\le1\)。根式分子分母同乘 \(\sqrt{1+x}-\sqrt{1-x}\)，把真数改写为 \(\frac{x}{1+\sqrt{1-x^2}}\) 后求导。在 \(x=1\)，令 \(h=1-x>0\)，函数值减去端点值等于 \(\ln(1-h)-\ln(1+\sqrt{2h-h^2})\sim-\sqrt{2h}\)，左差商趋于 \(+\infty\)。`,
    '外层三次幂，内层正弦与余弦之和。',
    '从立方到余弦再到四倍角，三个因子依次相乘。',
    R`内层根式的导数是 \(\frac{x}{\sqrt{1+x^2}}\)。`,
    '从立方、正弦到平方依次求导。',
    R`定义域 \(|x|\ge1\)。内点使用 \(\sqrt{1-\frac1{x^2}}=\frac{\sqrt{x^2-1}}{|x|}\)。在 \(x=\pm1\) 的内侧可取差商，借 \(1-\cos v\sim\frac{v^2}{2}\) 可知函数增量为距离的平方根量级，单侧差商无有限值。`,
    R`平方的导数先给 \(2\arctan(x^3)\)，再乘反正切和立方的导数。`,
    R`按教材反余切支，导数为 \(-\frac1{1+t^2}\)。代入商的导数，并用 \((1-x)^2+(1+x)^2=2(1+x^2)\)。`,
    R`\(\cos x\ne0\) 时反正弦的内层严格小于 1。在 \(a=\frac\pi2+k\pi\)，令 \(v=\frac\pi2-y(a+h)\)，则 \(1-\cos v=\sin^2h\sim h^2\)，从而 \(v\sim\sqrt2|h|\)，左右差商异号，故不可导。`,
    '内层一次式的导数为 1。',
    '先用常底数指数函数求导，再乘正弦的导数。',
    R`\(x>0\) 时 \(\ln y=\sin x\ln x\)，用乘积法则。`,
    R`在 \(x>0\)，\(\ln y=x^x\ln x\) 且 \((x^x)'=x^x(1+\ln x)\)，一次取对数便可涵盖整个正半轴。`,
    '两个加项分别由指数和二倍角正弦求导得到。',
    R`在 \(x>0\) 逐层套链式法则。由于 \(y(0)=0,\ y(h)\ge h^{\frac18}\)（\(h>0\)），0 的右差商趋于 \(+\infty\)。`,
    '每层正弦各产生一个余弦因子，内层的自变量始终保留。',
    R`要求 \(\sin x\ne0,\ \sin w\ne0\)。依次求 \(w'\)、中间商的导数和最外层正弦的导数。`,
    R`在底数全为正的区间，先取对数，把乘积化为和。若具体指数使原式也在其他区间成立，可使用乘积法则和相应实幂的求导范围单独核对。`,
    R`取 \(a^2>b^2\)，故分母 \(a+b\sin x\) 恒非零。令反正弦真数为 \(u\)，则 \(u'=\frac{(a^2-b^2)\cos x}{(a+b\sin x)^2}\)，且 \(1-u^2=\frac{(a^2-b^2)\cos^2x}{(a+b\sin x)^2}\)。在 \(\cos x=0\) 的点，\(u\) 达到 \(\pm1\)，且 \(1-u^2\) 与到该点距离的平方同阶。反正弦与端点值之差是 \(|h|\) 量级、符号固定，左右导数异号。`
  ], '从最外层列导数因子，遇到平方根或反正弦的端点须另算差商。',
    R`求 \(F(x)=\arcsin(\cos^2x)\) 在 \(\sin x\ne0\) 处的导数，并判断 \(x=0\) 是否可导。`,
    R`\(F'(x)=-\frac{2\sin x\cos x}{\sqrt{1-\cos^4x}}\)。在 0，设 \(v=\frac\pi2-F(h)\)，则 \(1-\cos v=\sin^2h\sim h^2\)，所以 \(v\sim\sqrt2|h|\)。左导数为 \(\sqrt2\)，右导数为 \(-\sqrt2\)，从而不可导。`);

  add(4, 'calculation', '函数关系中的自变量平移',
    R`在 \(f(x)=x^3\)、\(f(x+1)=x^3\)、\(f(x-1)=x^3\) 三种情形分别求 \(f'(x), f'(x+1), f'(x-1)\)。`,
    R`先还原 \(f\) 的表达式，求出导函数，再把三种自变量代入。这样可区分 \(f\) 的自变量平移与导函数在另一点的取值。

（1）已知 \(f(t)=t^3\)，故 \(f'(t)=3t^2\)。代 \(t=x,x+1,x-1\)，相应得到
\[
3x^2,\qquad3(x+1)^2,\qquad3(x-1)^2 .
\]

（2）令 \(t=x+1\)，则 \(f(t)=(t-1)^3\)，所以 \(f'(t)=3(t-1)^2\)。在指定三点的值依次为
\[
3(x-1)^2,\qquad3x^2,\qquad3(x-2)^2 .
\]

（3）令 \(t=x-1\)，则 \(f(t)=(t+1)^3\)，所以 \(f'(t)=3(t+1)^2\)。在指定三点的值依次为
\[
3(x+1)^2,\qquad3(x+2)^2,\qquad3x^2 .
\]`,
    R`（1）已知 \(f(t)=t^3\)，故 \(f'(t)=3t^2\)。代 \(t=x,x+1,x-1\)，相应得到
\[
3x^2,\qquad3(x+1)^2,\qquad3(x-1)^2 .
\]

（2）令 \(t=x+1\)，则 \(f(t)=(t-1)^3\)，所以 \(f'(t)=3(t-1)^2\)。在指定三点的值依次为
\[
3(x-1)^2,\qquad3x^2,\qquad3(x-2)^2 .
\]

（3）令 \(t=x-1\)，则 \(f(t)=(t+1)^3\)，所以 \(f'(t)=3(t+1)^2\)。在指定三点的值依次为
\[
3(x+1)^2,\qquad3(x+2)^2,\qquad3x^2 .
\]`,
    '判断哪一个量占据函数自变量的位置，再换成自由变量。',
    R`若 \(f(2x-1)=x^2+1\)，求 \(f'(3)\) 和 \(f'(2x-1)\)。`,
    R`由 \(f(t)=\frac{(t+1)^2}{4}+1\) 得 \(f'(t)=\frac{t+1}2\)。两个所求结果依次为 2 和 \(x\)。`);

  add(5, 'calculation', '常参数与变量嵌套',
    R`\(g\) 可导，\(a\) 为常数。分别求 \(g(x+g(a)),g(x+g(x)),g(xg(a)),g(xg(x))\) 的导数。`,
    R`先求括号内函数的导数。\(g(a)\) 是常数，\(g(x)\) 随 \(x\) 变化；第四问的内层本身是一个乘积。

各式在其内层与外层 \(g\) 都有定义并可导的点求导。由链式法则 \(f'=g'(u)u'\)。

（1）\(u=x+g(a)\)，因 \(a\) 固定，有 \(u'=1\)。故 \(f'(x)=g'(x+g(a))\)。

（2）\(u=x+g(x)\)，有 \(u'=1+g'(x)\)。故
\[
f'(x)=g'(x+g(x))(1+g'(x)).
\]

（3）\(u=xg(a)\)，有 \(u'=g(a)\)。故 \(f'(x)=g'(xg(a))g(a)\)。

（4）\(u=xg(x)\)。由乘积法则 \(u'=g(x)+xg'(x)\)，故
\[
f'(x)=g'(xg(x))(g(x)+xg'(x)).
\]`,
    R`各式在其内层与外层 \(g\) 都有定义并可导的点求导。由链式法则 \(f'=g'(u)u'\)。

（1）\(u=x+g(a)\)，因 \(a\) 固定，有 \(u'=1\)。故 \(f'(x)=g'(x+g(a))\)。

（2）\(u=x+g(x)\)，有 \(u'=1+g'(x)\)。故
\[
f'(x)=g'(x+g(x))(1+g'(x)).
\]

（3）\(u=xg(a)\)，有 \(u'=g(a)\)。故 \(f'(x)=g'(xg(a))g(a)\)。

（4）\(u=xg(x)\)。由乘积法则 \(u'=g(x)+xg'(x)\)，故
\[
f'(x)=g'(xg(x))(g(x)+xg'(x)).
\]`,
    '常量 g(a) 仍可作乘法系数。g(x) 出现在内层时需继续求导。',
    R`若 \(g(0)=1,\ g'(0)=2,\ g'(1)=-1\)，求 \(F(x)=g(g(x)+x^2)\) 在 0 的导数。`,
    R`在 0 的内层取值为 1，内层导数为 \(g'(0)+2\cdot0=2\)。故 \(F'(0)=g'(1)\cdot2=-2\)。`);

  add(6, 'proof', '复合导数相等的必要条件',
    R`若在 \(x=1\) 处，\(f(x^2)\) 与 \(f^2(x)\) 的导数相等，且 \(f\) 在 1 可导，证明 \(f'(1)=0\) 或 \(f(1)=1\)。`,
    R`在同一点分别求复合 \(f(x^2)\) 与平方 \([f(x)]^2\) 的导数。整理后为因子乘积，还须保留导数为零的情形。

因 \(f\) 在 1 可导，且 \(1^2=1\)，两项都能在 1 用链式法则，
\[\begin{aligned}
\left.(f(x^2))'\right|_{x=1}&=2f'(1),\\
\left.([f(x)]^2)'\right|_{x=1}&=2f(1)f'(1).
\end{aligned}\]
由题设两式相等，得 \(2f'(1)[1-f(1)]=0\)，所以 \(f'(1)=0\) 或 \(f(1)=1\)。`,
    R`因 \(f\) 在 1 可导，且 \(1^2=1\)，两项都能在 1 用链式法则，
\[\begin{aligned}
\left.(f(x^2))'\right|_{x=1}&=2f'(1),\\
\left.([f(x)]^2)'\right|_{x=1}&=2f(1)f'(1).
\end{aligned}\]
由题设两式相等，得 \(2f'(1)[1-f(1)]=0\)，所以 \(f'(1)=0\) 或 \(f(1)=1\)。`,
    '对两个复合分别求导。相等后做因式分解，保留导数为零的情形。',
    R`若 \(f\) 在 1 可导，并且 \(f(x^3)\) 与 \(f(x)^3\) 在 1 处的导数相同，列出 \(f(1),f'(1)\) 的所有可能关系，再举出满足 \(f'(1)\ne0\) 且 \(f(1)<0\) 的例子。`,
    R`由 \(3f'(1)=3f(1)^2f'(1)\) 得 \(f'(1)=0\) 或 \(f(1)=\pm1\)。例如 \(f(x)=x-2\)，此时 \(f'(1)=1,\ f(1)=-1\)。`);

  add(7, 'proof', '双曲函数的导数公式',
    R`用 \(\sinh x=\frac{e^x-e^{-x}}2,\ \cosh x=\frac{e^x+e^{-x}}2,\ \tanh x=\frac{\sinh x}{\cosh x},\ \coth x=\frac{\cosh x}{\sinh x}\) 的定义，证明：(1) \((\sinh x)'=\cosh x\)，(2) \((\cosh x)'=\sinh x\)，(3) \((\tanh x)'=\frac1{\cosh^2x}\)，(4) \((\coth x)'=-\frac1{\sinh^2x}\)。`,
    R`用指数函数的和、差求前两式。剩下两式用商法则，需要先核对各自的分母是否为零。

（1）由 \((e^{-x})'=-e^{-x}\)，在全轴上
\[
(\sinh x)'=\tfrac12(e^x+e^{-x})=\cosh x .
\]

（2）在全轴上
\[
(\cosh x)'=\tfrac12(e^x-e^{-x})=\sinh x .
\]

（3）\(\cosh x>0\)。由定义，
\[
\begin{aligned}
&\cosh^2x-\sinh^2x\\
&=\tfrac14[(e^x+e^{-x})^2\\
&\qquad-(e^x-e^{-x})^2]\\
&=e^xe^{-x}=1.
\end{aligned}
\]
故全轴上
\[
(\tanh x)'=\tfrac{\cosh^2x-\sinh^2x}{\cosh^2x}
=\tfrac1{\cosh^2x}.
\]

（4）\(\sinh x=0\) 当且仅当 \(x=0\)。在 \(x\ne0\) 用商法则，
\[
\begin{aligned}
&(\coth x)'=\tfrac{\sinh^2x-\cosh^2x}{\sinh^2x}\\
&=-\tfrac1{\sinh^2x}.
\end{aligned}
\]`,
    R`（1）由 \((e^{-x})'=-e^{-x}\)，在全轴上
\[
(\sinh x)'=\tfrac12(e^x+e^{-x})=\cosh x .
\]

（2）在全轴上
\[
(\cosh x)'=\tfrac12(e^x-e^{-x})=\sinh x .
\]

（3）\(\cosh x>0\)。由定义，
\[
\begin{aligned}
&\cosh^2x-\sinh^2x\\
&=\tfrac14[(e^x+e^{-x})^2\\
&\qquad-(e^x-e^{-x})^2]\\
&=e^xe^{-x}=1.
\end{aligned}
\]
故全轴上
\[
(\tanh x)'=\tfrac{\cosh^2x-\sinh^2x}{\cosh^2x}
=\tfrac1{\cosh^2x}.
\]

（4）\(\sinh x=0\) 当且仅当 \(x=0\)。在 \(x\ne0\) 用商法则，
\[
\begin{aligned}
&(\coth x)'=\tfrac{\sinh^2x-\cosh^2x}{\sinh^2x}\\
&=-\tfrac1{\sinh^2x}.
\end{aligned}
\]`,
    '由指数定义得到双曲恒等式和基本导数，再处理两种倒数关系。',
    R`在 \(x\ne0\) 上求 \(F(x)=\tanh x\coth x+\frac1{\cosh x}\) 的导数，并求 \(F'(0)\)（若以连续值补定义）。`,
    R`在非零处 \(\tanh x\coth x=1\)，所以 \(F'(x)=-\frac{\sinh x}{\cosh^2x}\)。连续补定义使式子在全轴等于 \(1+\frac1{\cosh x}\)，由同一求导式得 \(F'(0)=0\)。`);

  calculations(8, '双曲函数复合求导', [
    R`\sinh^3 x`, R`\cosh(\sinh x)`, R`\ln\cosh x`, R`\arctan(\tanh x)`
  ], [
    R`3\sinh^2x\cosh x`, R`\sinh(\sinh x)\cosh x`, R`\tanh x`,
    R`\frac1{\cosh^2x+\sinh^2x}`
  ], [
    '立方求导后乘双曲正弦的导数。', '外层双曲余弦求导成双曲正弦，内层仍保留。',
    '双曲余弦恒正，导数除以原函数即所求。',
    R`链式法则先写 \(\frac{1}{(1+\tanh^2x)\cosh^2x}\)，通分化简。`
  ], '先写外层函数导数，再乘内层在当前点的导数。',
    R`求 \(\ln(1-\tanh^2 x)\) 的导数。`,
    R`由 \(\cosh^2x-\sinh^2x=1\)，真数等于 \(\frac1{\cosh^2x}>0\)。原函数等于 \(-2\ln\cosh x\)，导数为 \(-2\tanh x\)。`);

  add(9, 'calculation', '反双曲函数及其复合',
    R`求 (1) \(\operatorname{arsinh}x\)，(2) \(\operatorname{arcosh}x\)，(3) \(\operatorname{artanh}x\)，(4) \(\operatorname{arcoth}x\)，(5) \(\operatorname{artanh}x-\operatorname{arcoth}\frac1x\)，(6) \(\operatorname{arsinh}(\tan x)\) 的导数。`,
    R`先给出每个反函数对应的原函数单调分支。反双曲余弦须检查端点。复合函数先求外层对真数的导数，再乘真数的导数。

（1）令 \(y=\operatorname{arsinh}x\)，则 \(x=\sinh y\) 在全轴严格递增、值域为全轴。其导数 \(\cosh y=\sqrt{1+x^2}>0\)，所以
\[
y'=\tfrac1{\sqrt{1+x^2}}\qquad(x\in\mathbb R).
\]

（2）令 \(y=\operatorname{arcosh}x\ge0\)，则 \(x=\cosh y\) 在 \(y\ge0\) 严格递增。若 \(x>1\)，有 \(y>0\)，且 \((\cosh y)'=\sinh y=\sqrt{x^2-1}>0\)，故 \(y'=\tfrac1{\sqrt{x^2-1}}\)。在 \(x=1\)，\(y=0\)。令 \(x=1+h\)，\(h\downarrow0\)，则 \(y\to0^+\)。由 \(\sinh\) 在 0 的导数为 1，
\[
h=\cosh y-1=2\sinh^2(\tfrac y2)\sim\tfrac{y^2}{2}.
\]
故 \(\tfrac yh\to+\infty\)，在 \(x=1\) 没有有限的右导数。

（3）\(x=\tanh y\) 在全轴导数为 \(1-\tanh^2 y>0\)，值域为 \((-1,1)\)。由反函数求导，
\[
(\operatorname{artanh}x)'=\tfrac1{1-x^2},\quad |x|<1.
\]

（4）\(x=\coth y\) 在 \(y<0\)、\(y>0\) 分别严格递减，值域分别为 \((-\infty,-1)\) 和 \((1,+\infty)\)。在两支上导数为 \(1-\coth^2 y<0\)，故
\[
(\operatorname{arcoth}x)'=\tfrac1{1-x^2},\quad |x|>1.
\]

（5）公共定义域为 \(0<|x|<1\)。由（4）及链式法则，
\[
\left(\operatorname{arcoth}(\tfrac1x)\right)'
=\tfrac{-\tfrac1{x^2}}{1-\tfrac1{x^2}}
=\tfrac1{1-x^2}.
\]
这与第一项的导数在公共定义域相等，故两者之差的导数为 0。

（6）当 \(\cos x\ne0\) 时，外层反双曲正弦与内层正切均可导，
\[\begin{aligned}
y'&=\tfrac{\sec^2x}{\sqrt{1+\tan^2x}}\\
&=\tfrac{\sec^2x}{|\sec x|}=|\sec x|.
\end{aligned}\]`,
    R`（1）令 \(y=\operatorname{arsinh}x\)，则 \(x=\sinh y\) 在全轴严格递增、值域为全轴。其导数 \(\cosh y=\sqrt{1+x^2}>0\)，所以
\[
y'=\tfrac1{\sqrt{1+x^2}}\qquad(x\in\mathbb R).
\]

（2）令 \(y=\operatorname{arcosh}x\ge0\)，则 \(x=\cosh y\) 在 \(y\ge0\) 严格递增。若 \(x>1\)，有 \(y>0\)，且 \((\cosh y)'=\sinh y=\sqrt{x^2-1}>0\)，故 \(y'=\tfrac1{\sqrt{x^2-1}}\)。在 \(x=1\)，\(y=0\)。令 \(x=1+h\)，\(h\downarrow0\)，则 \(y\to0^+\)。由 \(\sinh\) 在 0 的导数为 1，
\[
h=\cosh y-1=2\sinh^2(\tfrac y2)\sim\tfrac{y^2}{2}.
\]
故 \(\tfrac yh\to+\infty\)，在 \(x=1\) 没有有限的右导数。

（3）\(x=\tanh y\) 在全轴导数为 \(1-\tanh^2 y>0\)，值域为 \((-1,1)\)。由反函数求导，
\[
(\operatorname{artanh}x)'=\tfrac1{1-x^2},\quad |x|<1.
\]

（4）\(x=\coth y\) 在 \(y<0\)、\(y>0\) 分别严格递减，值域分别为 \((-\infty,-1)\) 和 \((1,+\infty)\)。在两支上导数为 \(1-\coth^2 y<0\)，故
\[
(\operatorname{arcoth}x)'=\tfrac1{1-x^2},\quad |x|>1.
\]

（5）公共定义域为 \(0<|x|<1\)。由（4）及链式法则，
\[
\left(\operatorname{arcoth}(\tfrac1x)\right)'
=\tfrac{-\tfrac1{x^2}}{1-\tfrac1{x^2}}
=\tfrac1{1-x^2}.
\]
这与第一项的导数在公共定义域相等，故两者之差的导数为 0。

（6）当 \(\cos x\ne0\) 时，外层反双曲正弦与内层正切均可导，
\[\begin{aligned}
y'&=\tfrac{\sec^2x}{\sqrt{1+\tan^2x}}\\
&=\tfrac{\sec^2x}{|\sec x|}=|\sec x|.
\end{aligned}\]`,
    '由反函数关系求倒数，根号的取值由反函数选择的支确定。',
    R`求 \(F(x)=\operatorname{arcosh}(1+x^2)\) 在 \(x\ne0\) 的导数，并判断其在 0 是否可导。`,
    R`当 \(x\ne0\)，\(F'(x)=\frac{2x}{|x|\sqrt{2+x^2}}\)。在 0，令 \(y=F(x)\ge0\)，由 \(x^2=\cosh y-1\sim\frac{y^2}{2}\) 得 \(y\sim\sqrt2|x|\)。左右差商趋于 \(-\sqrt2,\sqrt2\)，所以不可导。`);
})();
