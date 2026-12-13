import { renderFullStack } from "@/lib/full-stack-html";

(window as unknown as { __renderFullStack?: () => string }).__renderFullStack =
  renderFullStack;
