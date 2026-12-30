import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";
import * as T from "three";
export default function HeroCanvas() {
  const ref = useRef<HTMLCanvasElement>(null),
    reduce = useReducedMotion();
  useEffect(() => {
    const canvas = ref.current!;
    if (!canvas.getContext("webgl2")) return;
    const renderer = new T.WebGLRenderer({ canvas, alpha: true });
    const scene = new T.Scene(),
      camera = new T.Camera();
    const uniforms = {
      t: { value: 0 },
      p: { value: new T.Vector2() },
      size: { value: new T.Vector2() },
    };
    const mat = new T.ShaderMaterial({
      uniforms,
      transparent: true,
      vertexShader: "void main(){gl_Position=vec4(position.xy,0.,1.);}",
      fragmentShader: `uniform float t;uniform vec2 p,size;
float rand(vec2 q){return fract(sin(dot(q,vec2(41.13,71.7)))*4358.12);}
void main(){
vec2 uv=gl_FragCoord.xy/size;
vec2 q=(uv-vec2(.5,.57)-p)*size/size.y;
float mist=exp(-5.*length(q-vec2(sin(t*.4)*.18,.08)));
vec2 grid=floor((gl_FragCoord.xy+vec2(t*4.,-t*6.))/2.);
float band=exp(-10.*abs(q.y-.16*sin(7.*q.x+t*.2)));
float dust=step(.97,rand(grid))*band*.56;
float rings=1.-smoothstep(.0002,.0016,abs(length(q)-.33));
gl_FragColor=vec4(1.,.92,.8,.4*mist+dust+.28*rings+.06*rand(gl_FragCoord.xy));
}`,
    });
    const geo = new T.PlaneGeometry(2, 2);
    scene.add(new T.Mesh(geo, mat));
    let frame = 0,
      x = 0,
      y = 0,
      last = -100;
    function draw(time: number) {
      if (!reduce) frame = requestAnimationFrame(draw);
      if (
        time - last < 32 ||
        document.hidden ||
        (scrollY > canvas.clientHeight && !reduce)
      )
        return;
      last = time;
      uniforms.t.value = time * 0.001;
      uniforms.p.value.lerp(
        new T.Vector2(x, y + (scrollY / innerHeight) * 0.12),
        0.07,
      );
      renderer.render(scene, camera);
    }
    function resize() {
      let w = canvas.clientWidth,
        h = canvas.clientHeight;
      const scale = Math.min(1, 1800 / w);
      renderer.setSize(w * scale, h * scale, false);
      uniforms.size.value.set(canvas.width, canvas.height);
      if (reduce) renderer.render(scene, camera);
    }
    function move(e: PointerEvent) {
      x = (e.clientX / innerWidth - 0.5) * 0.06;
      y = (0.5 - e.clientY / innerHeight) * 0.06;
    }
    resize();
    if (!reduce) draw(0);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", move);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", move);
      geo.dispose();
      mat.dispose();
      renderer.dispose();
    };
  }, [reduce]);
  return (
    <canvas
      aria-hidden
      ref={ref}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
