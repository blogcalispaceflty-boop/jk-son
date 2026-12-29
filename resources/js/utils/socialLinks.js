
import { Globe } from "lucide-react";

import {
    FaInstagram,
    FaFacebookF,
    FaLinkedinIn,
    FaYoutube,
    FaTwitter,
    FaWhatsapp,
    FaTelegramPlane,
    FaPinterestP,
    FaTiktok,
    FaSnapchatGhost,
    FaRedditAlien,
} from "react-icons/fa";

import {
    FaXTwitter,
    FaThreads,
} from "react-icons/fa6";

const platforms = new Map([
    ["instagram", ["Instagram", FaInstagram, "#E4405F"]],
    ["facebook", ["Facebook", FaFacebookF, "#1877F2"]],
    ["linkedin", ["LinkedIn", FaLinkedinIn, "#0A66C2"]],
    ["youtube", ["YouTube", FaYoutube, "#FF0000"]],
    ["twitter", ["Twitter", FaTwitter, "#1DA1F2"]],
    ["x", ["X", FaXTwitter, "#171717"]],
    ["whatsapp", ["WhatsApp", FaWhatsapp, "#25D366"]],
    ["telegram", ["Telegram", FaTelegramPlane, "#229ED9"]],
    ["pinterest", ["Pinterest", FaPinterestP, "#E60023"]],
    ["tiktok", ["TikTok", FaTiktok, "#171717"]],
    ["threads", ["Threads", FaThreads, "#171717"]],
    ["snapchat", ["Snapchat", FaSnapchatGhost, "#E5C900"]],
    ["reddit", ["Reddit", FaRedditAlien, "#FF4500"]],
]);

export function getVisibleSocialLinks(social = {}) {
    return Object.entries(social || {}).flatMap(([key, cfg]) => {
        if (!cfg || ![true, 1, "1"].includes(cfg.visible)) {
            return [];
        }

        if (typeof cfg.url !== "string") {
            return [];
        }

        let url;

        try {
            url = new URL(cfg.url.trim());

            if (!["http:", "https:"].includes(url.protocol)) {
                return [];
            }
        } catch {
            return [];
        }

        const platformKey = key.toLowerCase();

        const [name, icon, color] = platforms.get(platformKey) || [
            key
                .replace(/[-_]/g, " ")
                .replace(/\b\w/g, (char) => char.toUpperCase()),
            Globe,
            undefined,
        ];

        return [
            {
                key,
                label: cfg.name?.trim() || name,
                href: url.href,
                icon,
                color,
            },
        ];
    });
}
