import React from "react";
import AnimatedText from "../components/templates/animated-text";
import ChapterTitle from "../components/templates/chapter-title";
import EndCard from "../components/templates/end-card";
import LowerThird from "../components/templates/lower-third";
import NotificationPop from "../components/templates/notification-pop";
import QuoteCard from "../components/templates/quote-card";
import SubscribeReminder from "../components/templates/subscribe-reminder";
import TypewriterSubtitle from "../components/templates/typewriter-subtitle";

export type ReusableTemplateId =
  | "animated-text"
  | "chapter-title"
  | "end-card"
  | "lower-third"
  | "notification-pop"
  | "quote-card"
  | "subscribe-reminder"
  | "typewriter-subtitle";

export type TemplateCustomizationProps = {
  primaryText?: string;
  secondaryText?: string;
  accentColor?: string;
};

export type TemplateRegistryEntry = {
  id: ReusableTemplateId;
  label: string;
  category: "text" | "social" | "content";
  fullScreenBackground?: boolean;
  component: React.ComponentType<TemplateCustomizationProps>;
};

export const reusableTemplates: TemplateRegistryEntry[] = [
  {
    id: "lower-third",
    label: "Lower Third",
    category: "text",
    component: LowerThird,
  },
  {
    id: "animated-text",
    label: "Animated Text",
    category: "text",
    component: AnimatedText,
  },
  {
    id: "typewriter-subtitle",
    label: "Typewriter Subtitle",
    category: "text",
    component: ({ primaryText, accentColor }: TemplateCustomizationProps) =>
      React.createElement(TypewriterSubtitle, {
        primaryText,
        accentColor,
      }),
  },
  {
    id: "chapter-title",
    label: "Chapter Title",
    category: "content",
    fullScreenBackground: true,
    component: ChapterTitle,
  },
  {
    id: "quote-card",
    label: "Quote Card",
    category: "content",
    fullScreenBackground: true,
    component: QuoteCard,
  },
  {
    id: "subscribe-reminder",
    label: "Subscribe Reminder",
    category: "social",
    fullScreenBackground: true,
    component: SubscribeReminder,
  },
  {
    id: "notification-pop",
    label: "Notification Pop",
    category: "social",
    fullScreenBackground: true,
    component: () => React.createElement(NotificationPop),
  },
  {
    id: "end-card",
    label: "End Card",
    category: "social",
    fullScreenBackground: true,
    component: () => React.createElement(EndCard),
  },
];

export const getReusableTemplate = (id: ReusableTemplateId) =>
  reusableTemplates.find((template) => template.id === id) ??
  reusableTemplates[0];
