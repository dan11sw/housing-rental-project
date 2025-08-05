import React from "react";
import { ReactUtils } from "src/utils/react-utils";
import ReactMemoTyped = ReactUtils.ReactMemoTyped;
import { ReactComponent as Arrow1DownSvg } from "src/resources/images/arrow-1-down.svg";
import { ReactComponent as Arrow2ForwardSvg } from "src/resources/images/arrow-2-forward.svg";
import { ReactComponent as Arrow3UpRightSvg } from "src/resources/images/arrow-3-up-right.svg";
import { ReactComponent as LogoSvg } from "src/resources/images/logo-2.svg";
import { ReactComponent as Arrow4DownSvg } from "src/resources/images/arrow-4-down.svg";
import { ReactComponent as Arrow5FwdSvg } from "src/resources/images/arrow-5-fwd.svg";
import { ReactComponent as CautionSvg } from "src/resources/images/caution.svg";
import { ReactComponent as CheckmarkSvg } from "src/resources/images/checkmark.svg";
import { ReactComponent as ClipSvg } from "src/resources/images/clip.svg";
import { ReactComponent as Cross2Svg } from "src/resources/images/cross-2.svg";
import { ReactComponent as DoubleCheckmarkSvg } from "src/resources/images/double-checkmark.svg";
import { ReactComponent as EyeCrossedOutSvg } from "src/resources/images/eye-crossed-out.svg";
import { ReactComponent as EyeSvg } from "src/resources/images/eye.svg";
import { ReactComponent as HeartSvg } from "src/resources/images/heart.svg";
import { ReactComponent as HomeSvg } from "src/resources/images/home.svg";
import { ReactComponent as MailSvg } from "src/resources/images/mail.svg";
import { ReactComponent as PencilWriteSvg } from "src/resources/images/pencil-write.svg";
import { ReactComponent as Plane1Svg } from "src/resources/images/plane-1.svg";
import { ReactComponent as ProfileSvg } from "src/resources/images/profile.svg";
import { ReactComponent as RingingBellSvg } from "src/resources/images/ringing-bell.svg";
import { ReactComponent as SearchSvg } from "src/resources/images/search.svg";
import { ReactComponent as Spinner8LinesSvg } from "src/resources/images/spinner-8-lines.svg";
import styled, { keyframes } from "styled-components";

export namespace SimpleSvgIcons {
  // Base interface for simple svg icons

  type SvgProps = React.SVGProps<SVGSVGElement> & { title?: string };
  type CustomIconProps = {
    mainColor?: string | undefined;
    size?: number | string | undefined;
  };
  type SvgElement = {
    SvgComponent: React.FunctionComponent<
      React.SVGProps<SVGSVGElement> & { title?: string }
    >;
  };

  export type SimpleSvgIconProps = CustomIconProps & SvgProps & SvgElement;
  let SimpleSvgIcon_ = ({
    mainColor = "black",
    size,
    SvgComponent,
    ...props
  }: SimpleSvgIconProps) => {
    const { style, ...restProps } = props;
    return (
      <SvgComponent
        style={{
          width: size,
          height: size,
          maxWidth: "100%",
          maxHeight: "100%",
          fill: mainColor,
          stroke: mainColor,
          ...style,
        }}
        {...restProps}
      />
    );
  };
  export const SimpleSvgIcon = ReactMemoTyped(SimpleSvgIcon_);

  // Icons

  export type IconProps = CustomIconProps & SvgProps;

  let Arrow1Down_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Arrow1DownSvg} />
  );
  export const Arrow1DownIc = ReactMemoTyped(Arrow1Down_);

  let Arrow2Forward_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Arrow2ForwardSvg} />
  );
  export const Arrow2ForwardIc = ReactMemoTyped(Arrow2Forward_);

  let Arrow3UpRight_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Arrow3UpRightSvg} />
  );
  export const Arrow3UpRightIc = ReactMemoTyped(Arrow3UpRight_);

  let Arrow4Down_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Arrow4DownSvg} />
  );
  export const Arrow4DownIc = ReactMemoTyped(Arrow4Down_);

  let Arrow5Fwd_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Arrow5FwdSvg} />
  );
  export const Arrow5FwdIc = ReactMemoTyped(Arrow5Fwd_);

  let Caution_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={CautionSvg} />
  );
  export const CautionIc = ReactMemoTyped(Caution_);

  let Checkmark_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={CheckmarkSvg} />
  );
  export const CheckmarkIc = ReactMemoTyped(Checkmark_);

  let Clip_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={ClipSvg} />
  );
  export const ClipIc = ReactMemoTyped(Clip_);

  let Cross2_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Cross2Svg} />
  );
  export const Cross2Ic = ReactMemoTyped(Cross2_);

  let DoubleCheckmark_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={DoubleCheckmarkSvg} />
  );
  export const DoubleCheckmarkIc = ReactMemoTyped(DoubleCheckmark_);

  let EyeCrossedOut_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={EyeCrossedOutSvg} />
  );
  export const EyeCrossedOutIc = ReactMemoTyped(EyeCrossedOut_);

  let Eye_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={EyeSvg} />
  );
  export const EyeIc = ReactMemoTyped(Eye_);

  let Heart_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={HeartSvg} />
  );
  export const HeartIc = ReactMemoTyped(Heart_);

  let Home_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={HomeSvg} />
  );
  export const HomeIc = ReactMemoTyped(Home_);

  let Logo_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={LogoSvg} />
  );
  export const LogoIc = ReactMemoTyped(Logo_);

  let Mail_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={MailSvg} />
  );
  export const MailIc = ReactMemoTyped(Mail_);

  let PencilWrite_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={PencilWriteSvg} />
  );
  export const PencilWriteIc = ReactMemoTyped(PencilWrite_);

  let Plane1_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Plane1Svg} />
  );
  export const Plane1Ic = ReactMemoTyped(Plane1_);

  let Profile_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={ProfileSvg} />
  );
  export const ProfileIc = ReactMemoTyped(Profile_);

  let RingingBell_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={RingingBellSvg} />
  );
  export const RingingBellIc = ReactMemoTyped(RingingBell_);

  let Search_ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={SearchSvg} />
  );
  export const SearchIc = ReactMemoTyped(Search_);

  const rotation = keyframes`
    100% { rotate: 1turn }
  `;
  const Spinner8Lines_ = styled(Spinner8LinesSvg)`
    animation: ${rotation} 3s linear infinite;
  `;
  let Spinner8Lines__ = (props: IconProps) => (
    <SimpleSvgIcon {...props} SvgComponent={Spinner8Lines_} />
  );
  export const Spinner8LinesIc = ReactMemoTyped(Spinner8Lines__);
}
