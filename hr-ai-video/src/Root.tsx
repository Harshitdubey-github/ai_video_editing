import "./index.css";
import { Composition } from "remotion";
import { HelloWorld, myCompSchema } from "./HelloWorld";
import { Logo, myCompSchema2 } from "./HelloWorld/Logo";
import { HRVideo } from "./HRVideo";
import { HRVideoFunk } from "./HRVideoFunk";
import { HRVideoFunk18s } from "./HRVideoFunk18s";
import { HRVideoV2 } from "./HRVideoV2";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      {/* HR AI Video V2 - Production-ready following v2 skills */}
      <Composition
        id="HRVideoV2"
        component={HRVideoV2}
        durationInFrames={360}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* HR AI Video FUNK 18s - Extended version */}
      <Composition
        id="HRVideoFunk18s"
        component={HRVideoFunk18s}
        durationInFrames={540}
        fps={30}
        width={1080}
        height={1920}
      />

      {/* HR AI Video FUNK - 8s with internet-native phrasing */}
      <Composition
        id="HRVideoFunk"
        component={HRVideoFunk}
        durationInFrames={240}
        fps={30}
        width={1080}
        height={1920}
      />
      <Composition
        id="HRVideo"
        component={HRVideo}
        durationInFrames={360}
        fps={30}
        width={1080}
        height={1920}
      />

      <Composition
        // You can take the "id" to render a video:
        // npx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        schema={myCompSchema}
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
          logoColor1: "#91EAE4",
          logoColor2: "#86A8E7",
        }}
      />

      {/* Mount any React component to make it show up in the sidebar and work on it individually! */}
      <Composition
        id="OnlyLogo"
        component={Logo}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        schema={myCompSchema2}
        defaultProps={{
          logoColor1: "#91dAE2" as const,
          logoColor2: "#86A8E7" as const,
        }}
      />
    </>
  );
};
