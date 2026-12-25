import type { IconType } from "react-icons";
import {
  SiPytorch,
  SiPython,
  SiFastapi,
  SiDocker,
  SiPostgresql,
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiNpm,
  SiPnpm,
  SiGit,
  SiGithub,
  SiFigma,
  SiTurborepo,
  SiDeno,
  SiMysql,
  SiMongodb,
  SiDiscord,
  SiVercel,
  SiAstro,
  SiEslint,
  SiReactquery,
  SiStripe,
  SiRedis,
  SiFirebase,
  SiScikitlearn,
  SiCelery,
  SiFramer,
  SiVite,
  SiDaisyui,
} from "react-icons/si";
import {
  AiFillLinkedin,
  AiOutlineArrowDown,
  AiOutlineGithub,
  AiOutlineCode,
  AiOutlineShareAlt,
  AiOutlineGlobal,
} from "react-icons/ai";
import { BsSun, BsMoon } from "react-icons/bs";
import {
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCheck,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineChip,
  HiOutlineClock,
  HiOutlineCog,
  HiOutlineExternalLink,
  HiOutlineGlobeAlt,
  HiOutlineInformationCircle,
  HiOutlineMail,
  HiOutlineMenu,
  HiOutlineMenuAlt4,
  HiOutlineMinus,
  HiOutlineMoon,
  HiOutlinePencil,
  HiOutlinePlus,
  HiOutlineRefresh,
  HiOutlineShare,
  HiOutlineSparkles,
  HiOutlineSun,
  HiOutlineTrash,
  HiOutlineUser,
  HiOutlineViewGrid,
  HiX,
  HiOutlineDocumentText,
  HiOutlineTranslate,
  HiOutlineChartBar,
  HiOutlineSearch,
  HiOutlineTerminal,
  HiOutlineShieldCheck,
  HiOutlineCreditCard,
  HiOutlineLightningBolt,
  HiOutlineServer,
  HiOutlineHeart,
  HiOutlineStar,
  HiOutlineHome,
  HiOutlineChatAlt2,
  HiOutlineCollection,
  HiOutlineScale,
  HiOutlineMap,
  HiOutlineSpeakerphone,
  HiOutlineTicket,
  HiOutlineUserGroup,
  HiOutlinePrinter,
  HiOutlineEye,
  HiOutlineLockClosed,
  HiOutlineDatabase,
  HiOutlineFilter,
  HiOutlinePuzzle,
  HiOutlineCube,
  HiOutlineDocumentSearch,
  HiOutlineClipboardCheck,
  HiOutlineKey,
  HiOutlineBan,
  HiOutlineCloudUpload,
  HiOutlineThumbUp,
  HiOutlineDownload,
  HiOutlineCode,
  HiOutlineDocumentAdd,
} from "react-icons/hi";
import {
  FiArrowUpRight,
  FiGithub,
  FiSend,
  FiLinkedin,
  FiTwitter,
  FiFacebook,
} from "react-icons/fi";
import { FaGithub, FaArrowRight } from "react-icons/fa";
import { BiRightArrowAlt } from "react-icons/bi";

/**
 * Mapping from a stable string id (stored in JSON) to the actual react-icons
 * component. The icon registry is the single point of truth: when a future
 * backend sends icons as strings, the consumer calls `getIcon(name)` and gets
 * back a renderable IconType.
 *
 * Use `null` to render a textual fallback (handled by the caller).
 */
const REGISTRY: Record<string, IconType> = {
  // Simple Icons (Si…)
  SiPytorch,
  SiPython,
  SiFastapi,
  SiDocker,
  SiPostgresql,
  SiNextdotjs,
  SiTypescript,
  SiReact,
  SiTailwindcss,
  SiJavascript,
  SiNodedotjs,
  SiExpress,
  SiNpm,
  SiPnpm,
  SiGit,
  SiGithub,
  SiFigma,
  SiTurborepo,
  SiDeno,
  SiMysql,
  SiMongodb,
  SiDiscord,
  SiVercel,
  SiAstro,
  SiEslint,
  SiReactquery,
  SiStripe,
  SiRedis,
  SiFirebase,
  SiScikitlearn,
  SiCelery,
  SiFramer,
  SiVite,
  SiDaisyui,

  // Ant Design Icons (Ai…)
  AiFillLinkedin,
  AiOutlineArrowDown,
  AiOutlineGithub,
  AiOutlineCode,
  AiOutlineShareAlt,
  AiOutlineGlobal,

  // Bootstrap Icons (Bs…)
  BsSun,
  BsMoon,

  // Heroicons (Hi…)
  HiOutlineAcademicCap,
  HiOutlineBriefcase,
  HiOutlineCheck,
  HiOutlineChevronDown,
  HiOutlineChevronUp,
  HiOutlineClock,
  HiOutlineGlobeAlt,
  HiOutlineInformationCircle,
  HiOutlineMenuAlt4,
  HiOutlineMinus,
  HiOutlineMoon,
  HiOutlinePlus,
  HiOutlineShare,
  HiOutlineSparkles,
  HiOutlineSun,
  HiOutlineTrash,
  HiOutlineUser,
  HiX,
  HiOutlineDocumentText,
  HiOutlineTranslate,
  HiOutlineChartBar,
  HiOutlineSearch,
  HiOutlineTerminal,
  HiOutlineShieldCheck,
  HiOutlineCreditCard,
  HiOutlineLightningBolt,
  HiOutlineServer,
  HiOutlineHeart,
  HiOutlineStar,
  HiOutlineHome,
  HiOutlineChatAlt2,
  HiOutlineCollection,
  HiOutlineScale,
  HiOutlineMap,
  HiOutlineSpeakerphone,
  HiOutlineTicket,
  HiOutlineUserGroup,
  HiOutlinePrinter,
  HiOutlineEye,
  HiOutlineLockClosed,
  HiOutlineDatabase,
  HiOutlineFilter,
  HiOutlinePuzzle,
  HiOutlineCube,
  HiOutlineDocumentSearch,
  HiOutlineClipboardCheck,
  HiOutlineKey,
  HiOutlineBan,
  HiOutlineCloudUpload,
  HiOutlineThumbUp,
  HiOutlineDownload,
  HiOutlineCode,
  HiOutlineDocumentAdd,

  // Aliased entries: keys are kept for backwards compatibility with the JSON
  // data and existing dashboard string references. The icons below were renamed
  // in `react-icons/hi` v5+ but the public ids are preserved here.
  HiOutlineArrowPath: HiOutlineRefresh,
  HiOutlineArrowTopRightOnSquare: HiOutlineExternalLink,
  HiOutlineBars3: HiOutlineMenu,
  HiOutlineCog6Tooth: HiOutlineCog,
  HiOutlineCpuChip: HiOutlineChip,
  HiOutlineEnvelope: HiOutlineMail,
  HiOutlinePaintBrush: HiOutlineSparkles,
  HiOutlinePencilSquare: HiOutlinePencil,
  HiOutlineRectangleStack: HiOutlineBriefcase,
  HiOutlineSquares2X2: HiOutlineViewGrid,
  HiOutlineCommandLine: HiOutlineTerminal,
  HiOutlineCodeBracket: HiOutlineCode,
  HiOutlineLanguage: HiOutlineTranslate,
  HiOutlineMagnifyingGlass: HiOutlineSearch,
  HiOutlineBolt: HiOutlineLightningBolt,
  HiOutlineServerStack: HiOutlineServer,
  HiOutlineDocumentArrowUp: HiOutlineDocumentAdd,
  HiOutlineDocumentArrowDown: HiOutlineDownload,
  HiOutlineChatBubbleLeftRight: HiOutlineChatAlt2,
  HiOutlineLayers: HiOutlineCollection,

  // Feather (Fi…)
  FiArrowUpRight,
  FiGithub,
  FiSend,
  FiLinkedin,
  FiTwitter,
  FiFacebook,

  // Font Awesome (Fa…)
  FaGithub,
  FaArrowRight,

  // BoxIcons (Bi…)
  BiRightArrowAlt,
};

/**
 * Resolve a string id to a react-icons component. Returns `null` for unknown
 * icons so the caller can render a textual fallback.
 */
export function getIcon(name: string | undefined | null): IconType | null {
  if (!name) return null;
  return REGISTRY[name] ?? null;
}

/**
 * Type-guard helper: true if the given name resolves to a renderable icon.
 */
export function hasIcon(name: string | undefined | null): boolean {
  return getIcon(name) !== null;
}

/**
 * Expose the full list of registered icon names. Useful for the future
 * dashboard when the admin needs to pick an icon from a dropdown.
 */
export const ICON_NAMES: string[] = Object.keys(REGISTRY);
