import CatIcon from "../res/cat.svg?react";
import ElephantIcon from "../res/elephant.svg?react";
import ChameleonIcon from "../res/chameleon.svg?react";
import ZebraIcon from "../res/zebra.svg?react";
import { createElement, SVGProps, type ReactNode } from "react";

type Props = {
  width?: number;
  height?: number;
  className?: string;
  css?: SVGProps<SVGSVGElement>;
};

const DEFAULT_SIZE = 100;

export const createCatIcon = (props?: Props): ReactNode => {
  return createElement(CatIcon, {
    width: DEFAULT_SIZE,
    height: DEFAULT_SIZE,
    className: `${props?.className || ""} animal-icon`,
    ...props?.css,
  });
};

export const createElephantIcon = (props?: Props): ReactNode => {
  return createElement(ElephantIcon, {
    width: DEFAULT_SIZE,
    height: DEFAULT_SIZE,
    className: `${props?.className || ""} animal-icon`,
    ...props?.css,
  });
};

export const createChameleonIcon = (props?: Props): ReactNode => {
  return createElement(ChameleonIcon, {
    width: DEFAULT_SIZE,
    height: DEFAULT_SIZE,
    className: `${props?.className || ""} animal-icon`,
    ...props?.css,
  });
};

export const createZebraIcon = (props?: Props): ReactNode => {
  return createElement(ZebraIcon, {
    width: DEFAULT_SIZE,
    height: DEFAULT_SIZE,
    className: `${props?.className || ""} animal-icon`,
    ...props?.css,
  });
};
