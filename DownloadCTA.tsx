import { useEffect, useState } from "react";
import Pixel from "./PixelSprite";
import { motion } from "framer-motion";
const installerUrl =
  import.meta.env.VITE_INSTALLER_URL
function platform() {
  const ua = navigator.userAgent;
  return /Android|iPhone|iPad/.test(ua)
    ? "Mobile"
    : /Win/.test(ua)
      ? "Windows"
      : /Mac/.test(ua)
        ? "macOS"
        : /Linux/.test(ua)
          ? "Linux"
          : "Other";
}
export function DownloadCTA({ hero = false }) {
  const [sent, set] = useState(false);
  useEffect(() => {
    if (sent) {
      const id = setTimeout(() => set(false), 3500);
      return () => clearTimeout(id);
    }
  }, [sent]);
  const direct = !hero || platform() === "Windows";
  return (
    <motion.a
      whileHover={{ scale: 1.04 }}
      whileTap={{ scale: 0.97 }}
      className="pill"
      href={direct ? installerUrl : "#download"}
      target={direct ? "_blank" : undefined}
      rel={direct ? "noopener noreferrer" : undefined}
      onClick={() => direct && set(true)}
    >
      <span aria-live="polite">
        {sent
          ? "Download requested"
          : direct
            ? "Download for Windows"
            : "Download options"}
      </span>
      <span className={sent ? "fill" : "bounce"}>
        <Pixel name={sent ? "check" : "arrow"} />
      </span>
    </motion.a>
  );
}
export function Releases() {
  const [selected, select] = useState("Windows"),
    [mac, setMac] = useState("macOS");
  useEffect(() => {
    if (platform() === "macOS") {
      const agent = navigator as Navigator & {
        userAgentData?: {
          getHighEntropyValues: (
            a: string[],
          ) => Promise<{ architecture: string }>;
        };
      };
      agent.userAgentData
        ?.getHighEntropyValues(["architecture"])
        .then(({ architecture: a }) =>
          setMac(
            a === "arm"
              ? "macOS · Apple Silicon"
              : a === "x86"
                ? "macOS · Intel"
                : "macOS",
          ),
        )
        .catch(() => {});
    }
  }, []);
  return (
    <section id="download" className="blockWrap">
      <small>04 / DOWNLOAD</small>
      <h2>Get Pissel.</h2>
      <p>
        Pissel is completely free and open source.{" "}
        <a
          className="text-violet-900 font-semibold underline underline-offset-4 whitespace-nowrap"
          href="https://github.com/yashrajsd/Pissel-SS"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub ↗
        </a>
      </p>
      <div className="flex gap-2 sm:gap-5 my-8">
        {(["Windows", "macOS", "Linux"] as const).map((os, i) => (
          <button
            className="os"
            key={os}
            aria-pressed={selected === os}
            onClick={() => select(os)}
          >
            <Pixel name={(["windows", "mac", "linux"] as const)[i]} />
            {os === "macOS" ? mac : os}
            <span>{i === 0 ? "x64 installer · 163 MB" : "Unavailable"}</span>
          </button>
        ))}
      </div>
      <div aria-live="polite">
        {selected === "Windows" ? (
          <DownloadCTA />
        ) : (
          <p>
            Only the Windows x64 build is available.{" "}
            {selected === "macOS"
              ? "Apple Silicon and Intel Macs are unsupported."
              : ""}
          </p>
        )}
      </div>
      <details id="release">
        <summary>Build 01 · Release notes and SHA-256</summary>
        <p>
          Windows x64 installer with local Kokoro voices, optional DirectML
          acceleration and speech noise filtering. Run Pissel-Setup-x64.exe and
          follow the setup wizard. Open Pissel from the Start menu.
        </p>
        <code className="break-all">
          01C172EB7ADF4E2D04B6F4AB938071E8897090A99219EC3D65F4D3C899852423
        </code>
      </details>
    </section>
  );
}
