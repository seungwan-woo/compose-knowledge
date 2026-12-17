---
type: reference
title: androidx.compose.ui.text TextStyle.kt source
description: "Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt"
tags:
  - Compose
  - Android
sources:
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 07f09ade563fe07a62dd26797ba27a2f6ff5571a
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1
    endLine: 35
    sha256: 3fb91246bb726896d690f0ae27cdc1e18d3e96eaeede1af31dc06d92ca2ea0a3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      /*
       * Copyright 2019 The Android Open Source Project
       *
       * Licensed under the Apache License, Version 2.0 (the "License");
       * you may not use this file except in compliance with the License.
       * You may obtain a copy of the License at
       *
       *      http://www.apache.org/licenses/LICENSE-2.0
       *
       * Unless required by applicable law or agreed to in writing, software
       * distributed under the License is distributed on an "AS IS" BASIS,
       * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
       * See the License for the specific language governing permissions and
       * limitations under the License.
       */

      package androidx.compose.ui.text

      import androidx.compose.runtime.Immutable
      import androidx.compose.runtime.Stable
      import androidx.compose.ui.graphics.Brush
      import androidx.compose.ui.graphics.Color
      import androidx.compose.ui.graphics.Shadow
      import androidx.compose.ui.graphics.drawscope.DrawStyle
      import androidx.compose.ui.text.font.FontFamily
      import androidx.compose.ui.text.font.FontStyle
      import androidx.compose.ui.text.font.FontSynthesis
      import androidx.compose.ui.text.font.FontWeight
      import androidx.compose.ui.text.intl.LocaleList
      import androidx.compose.ui.text.style.BaselineShift
      import androidx.compose.ui.text.style.Hyphens
      import androidx.compose.ui.text.style.LineBreak
      import androidx.compose.ui.text.style.LineHeightStyle
      import androidx.compose.ui.text.style.TextAlign
      import androidx.compose.ui.text.style.TextDecoration
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1010-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1010
    endLine: 1044
    sha256: 560fb43e086d97f0731887fa2ca50475dcfde50d0076d4a06314a02646c2f7d6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          @Deprecated(
              "TextStyle copy constructors that do not take new stable parameters " +
                  "like LineBreak, Hyphens, and TextMotion are deprecated. Please use the new stable " +
                  "copy constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              color: Color = this.spanStyle.color,
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              textAlign: TextAlign? = this.paragraphStyle.textAlign,
              textDirection: TextDirection? = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
              platformStyle: PlatformTextStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
              lineBreak: LineBreak? = this.paragraphStyle.lineBreak,
              hyphens: Hyphens? = this.paragraphStyle.hyphens,
          ): TextStyle {
              return TextStyle(
                  spanStyle =
                      // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                      this.spanStyle.copy(
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1045-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1045
    endLine: 1079
    sha256: 56fea619fda7a55ea61488b0d2a791a070a4c8971c7d9274e19cee2e607aed07
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          color = color,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
                          fontFeatureSettings = fontFeatureSettings,
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
                          textDecoration = textDecoration,
                          shadow = shadow,
                          platformStyle = platformStyle?.spanStyle,
                          drawStyle = this.drawStyle,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign ?: TextAlign.Unspecified,
                          textDirection = textDirection ?: TextDirection.Unspecified,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = platformStyle?.paragraphStyle,
                          lineHeightStyle = lineHeightStyle,
                          lineBreak = lineBreak ?: LineBreak.Unspecified,
                          hyphens = hyphens ?: Hyphens.Unspecified,
                          textMotion = this.textMotion,
                      ),
                  platformStyle = platformStyle,
              )
          }

          @Deprecated(
              "copy constructors that take nullable TextAlign, " +
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-106-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 106
    endLine: 140
    sha256: 41d837f258a083cd4653ac8218a558e8b1d35076be6457f7a91274e9040b1a5b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
          ) : this(
              createSpanStyle(
                  color = color,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
                  fontStyle = fontStyle,
                  fontSynthesis = fontSynthesis,
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = null,
                  drawStyle = null,
              ),
              createParagraphStyle(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = null,
                  lineHeightStyle = null,
                  lineBreak = LineBreak.Unspecified,
                  hyphens = Hyphens.Unspecified,
                  textMotion = null,
              ),
              platformStyle = null,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1080-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1080
    endLine: 1114
    sha256: 97e1df3bfa2529b32fb75b05d6b1454c592315ece4b07f270be7bfff55a4cadd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              color: Color = this.spanStyle.color,
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              drawStyle: DrawStyle? = this.spanStyle.drawStyle,
              textAlign: TextAlign? = this.paragraphStyle.textAlign,
              textDirection: TextDirection? = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
              platformStyle: PlatformTextStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
              lineBreak: LineBreak? = this.paragraphStyle.lineBreak,
              hyphens: Hyphens? = this.paragraphStyle.hyphens,
              textMotion: TextMotion? = this.paragraphStyle.textMotion,
          ): TextStyle {
              return TextStyle(
                  spanStyle =
                      // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                      this.spanStyle.copy(
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1115-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1115
    endLine: 1149
    sha256: 0d48edf64c8d4c8112d5e015468292a025b9c6039c334d6f91545b0141a15339
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          color = color,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
                          fontFeatureSettings = fontFeatureSettings,
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
                          textDecoration = textDecoration,
                          shadow = shadow,
                          platformStyle = platformStyle?.spanStyle,
                          drawStyle = drawStyle,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign ?: TextAlign.Unspecified,
                          textDirection = textDirection ?: TextDirection.Unspecified,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = platformStyle?.paragraphStyle,
                          lineHeightStyle = lineHeightStyle,
                          lineBreak = lineBreak ?: LineBreak.Unspecified,
                          hyphens = hyphens ?: Hyphens.Unspecified,
                          textMotion = textMotion,
                      ),
                  platformStyle = platformStyle,
              )
          }

          public fun copy(
              color: Color = this.spanStyle.color,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1150-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1150
    endLine: 1184
    sha256: 938f62625fe41d740720d82396a697f1c95d73f969e5b8c7643377d4af04d53a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              drawStyle: DrawStyle? = this.spanStyle.drawStyle,
              textAlign: TextAlign = this.paragraphStyle.textAlign,
              textDirection: TextDirection = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
              platformStyle: PlatformTextStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
              lineBreak: LineBreak = this.paragraphStyle.lineBreak,
              hyphens: Hyphens = this.paragraphStyle.hyphens,
              textMotion: TextMotion? = this.paragraphStyle.textMotion,
          ): TextStyle {
              return TextStyle(
                  spanStyle =
                      // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                      this.spanStyle.copy(
                          color = color,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
                          fontFeatureSettings = fontFeatureSettings,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1185-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1185
    endLine: 1219
    sha256: e362225058ff00b3b87ab1afbccff592e3704fd6e0e3253c9b5291c88fec9bb9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
                          textDecoration = textDecoration,
                          shadow = shadow,
                          platformStyle = platformStyle?.spanStyle,
                          drawStyle = drawStyle,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign,
                          textDirection = textDirection,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = platformStyle?.paragraphStyle,
                          lineHeightStyle = lineHeightStyle,
                          lineBreak = lineBreak,
                          hyphens = hyphens,
                          textMotion = textMotion,
                      ),
                  platformStyle = platformStyle,
              )
          }

          @Deprecated(
              "copy constructors that take nullable TextAlign, " +
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              brush: Brush?,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1220-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1220
    endLine: 1254
    sha256: 5f3d0fcaa3acd434ef64474ffe59181e628f0cf17d52c272ff4d630af061cadf
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              alpha: Float = this.spanStyle.alpha,
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              drawStyle: DrawStyle? = this.spanStyle.drawStyle,
              textAlign: TextAlign? = this.paragraphStyle.textAlign,
              textDirection: TextDirection? = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
              platformStyle: PlatformTextStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
              lineBreak: LineBreak? = this.paragraphStyle.lineBreak,
              hyphens: Hyphens? = this.paragraphStyle.hyphens,
              textMotion: TextMotion? = this.paragraphStyle.textMotion,
          ): TextStyle {
              return TextStyle(
                  spanStyle =
                      createSpanStyle(
                          brush = brush,
                          alpha = alpha,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1255-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1255
    endLine: 1289
    sha256: d5d53d1e83c2480f80ff6e59464263d4974dbef8caceb5a3362573554e2c96c3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          fontFeatureSettings = fontFeatureSettings,
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
                          textDecoration = textDecoration,
                          shadow = shadow,
                          platformStyle = platformStyle?.spanStyle,
                          drawStyle = drawStyle,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign ?: TextAlign.Unspecified,
                          textDirection = textDirection ?: TextDirection.Unspecified,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = platformStyle?.paragraphStyle,
                          lineHeightStyle = lineHeightStyle,
                          lineBreak = lineBreak ?: LineBreak.Unspecified,
                          hyphens = hyphens ?: Hyphens.Unspecified,
                          textMotion = textMotion,
                      ),
                  platformStyle = platformStyle,
              )
          }

          public fun copy(
              brush: Brush?,
              alpha: Float = this.spanStyle.alpha,
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1290-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1290
    endLine: 1324
    sha256: 3973a8f295c8ebae52871de6894b5f9ae07b98a3fa5bebf3ba1a8e3fcdc2a639
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              drawStyle: DrawStyle? = this.spanStyle.drawStyle,
              textAlign: TextAlign = this.paragraphStyle.textAlign,
              textDirection: TextDirection = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
              platformStyle: PlatformTextStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
              lineBreak: LineBreak = this.paragraphStyle.lineBreak,
              hyphens: Hyphens = this.paragraphStyle.hyphens,
              textMotion: TextMotion? = this.paragraphStyle.textMotion,
          ): TextStyle {
              return TextStyle(
                  spanStyle =
                      createSpanStyle(
                          brush = brush,
                          alpha = alpha,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
                          fontFeatureSettings = fontFeatureSettings,
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1325-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1325
    endLine: 1359
    sha256: e6968a4dee688b06f674924a652141c60f80ec3184f76c62ae25cccad7401f97
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          textDecoration = textDecoration,
                          shadow = shadow,
                          platformStyle = platformStyle?.spanStyle,
                          drawStyle = drawStyle,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign,
                          textDirection = textDirection,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = platformStyle?.paragraphStyle,
                          lineHeightStyle = lineHeightStyle,
                          lineBreak = lineBreak,
                          hyphens = hyphens,
                          textMotion = textMotion,
                      ),
                  platformStyle = platformStyle,
              )
          }

          /** The brush to use when drawing text. If not null, overrides [color]. */
          public val brush: Brush?
              get() = this.spanStyle.brush

          /** The text color. */
          public val color: Color
              get() = this.spanStyle.color

          /**
           * Opacity of text. This value is either provided along side Brush, or via alpha channel in
           * color.
           */
          public val alpha: Float
              get() = this.spanStyle.alpha
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1360-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1360
    endLine: 1394
    sha256: 362fcbb1c9f1f5c5984ea4e5fa478ef895634883031c4e5b29d4427de277f353
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
      
          /**
           * The size of glyphs to use when painting the text. This may be [TextUnit.Unspecified] for
           * inheriting from another [TextStyle].
           */
          public val fontSize: TextUnit
              get() = this.spanStyle.fontSize

          /** The typeface thickness to use when painting the text (e.g., bold). */
          public val fontWeight: FontWeight?
              get() = this.spanStyle.fontWeight

          /** The typeface variant to use when drawing the letters (e.g., italic). */
          public val fontStyle: FontStyle?
              get() = this.spanStyle.fontStyle

          /**
           * Whether to synthesize font weight and/or style when the requested weight or style cannot be
           * found in the provided font family.
           */
          public val fontSynthesis: FontSynthesis?
              get() = this.spanStyle.fontSynthesis

          /** The font family to be used when rendering the text. */
          public val fontFamily: FontFamily?
              get() = this.spanStyle.fontFamily

          /**
           * The advanced typography settings provided by font. The format is the same as the CSS
           * font-feature-settings attribute:
           * https://www.w3.org/TR/css-fonts-3/#font-feature-settings-prop
           */
          public val fontFeatureSettings: String?
              get() = this.spanStyle.fontFeatureSettings
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1395-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1395
    endLine: 1429
    sha256: 6a4f6096bf9a33db27c56617f0662e75d9ae5d6380c7099d80716924424700bf
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          /** The amount of space to add between each letter. */
          public val letterSpacing: TextUnit
              get() = this.spanStyle.letterSpacing

          /** The amount by which the text is shifted up from the current baseline. */
          public val baselineShift: BaselineShift?
              get() = this.spanStyle.baselineShift

          /** The geometric transformation applied the text. */
          public val textGeometricTransform: TextGeometricTransform?
              get() = this.spanStyle.textGeometricTransform

          /** The locale list used to select region-specific glyphs. */
          public val localeList: LocaleList?
              get() = this.spanStyle.localeList

          /** The background color for the text. */
          public val background: Color
              get() = this.spanStyle.background

          /** The decorations to paint on the text (e.g., an underline). */
          public val textDecoration: TextDecoration?
              get() = this.spanStyle.textDecoration

          /** The shadow effect applied on the text. */
          public val shadow: Shadow?
              get() = this.spanStyle.shadow

          /** Drawing style of text, whether fill in the text while drawing or stroke around the edges. */
          public val drawStyle: DrawStyle?
              get() = this.spanStyle.drawStyle

          /** The alignment of the text within the lines of the paragraph. */
          public val textAlign: TextAlign
              get() = this.paragraphStyle.textAlign
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-141-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 141
    endLine: 175
    sha256: 6f940642235aa8f37d3d26b75473ef555b5b75c5933a5585c6e25cceade6aa79
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          )

          @Deprecated(
              "TextStyle constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformTextStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
          ) : this(
              createSpanStyle(
                  color = color,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
                  fontStyle = fontStyle,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1430-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1430
    endLine: 1464
    sha256: 474bd3ec903e47906b0b4c4b5a5abe0dc7433ac533504a7d44134e10fb86a324
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getTextAlign-buA522U") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_textAlign: TextAlign?
              get() = this.textAlign

          /**
           * The algorithm to be used to resolve the final text and paragraph direction: Left To Right or
           * Right To Left. If no value is provided the system will use the [LayoutDirection] as the
           * primary signal.
           */
          public val textDirection: TextDirection
              get() = this.paragraphStyle.textDirection

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getTextDirection-mmuk1to") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_textDirection: TextDirection?
              get() = this.textDirection

          /** Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM. */
          public val lineHeight: TextUnit
              get() = this.paragraphStyle.lineHeight

          /** The indentation of the paragraph. */
          public val textIndent: TextIndent?
              get() = this.paragraphStyle.textIndent

          /**
           * The configuration for line height such as vertical alignment of the line, whether to apply
           * additional space as a result of line height to top of first line top and bottom of last line.
           *
           * The configuration is applied only when a [lineHeight] is defined.
           *
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1465-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1465
    endLine: 1499
    sha256: bf8ea34ad4c703a3a60e65ad35632a0b2e4e5ad7b6f6a78783bcc15380588e25
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * When null, [LineHeightStyle.Default] is used.
           */
          public val lineHeightStyle: LineHeightStyle?
              get() = this.paragraphStyle.lineHeightStyle

          /** The hyphens configuration of the paragraph. */
          public val hyphens: Hyphens
              get() = this.paragraphStyle.hyphens

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getHyphens-EaSxIns") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_hyphens: Hyphens?
              get() = this.hyphens

          /** The line breaking configuration of the paragraph. */
          public val lineBreak: LineBreak
              get() = this.paragraphStyle.lineBreak

          @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
          @get:JvmName("getLineBreak-LgCVezo") // b/320819734
          @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
          public val deprecated_boxing_lineBreak: LineBreak?
              get() = this.lineBreak

          /** Text character placement configuration, whether to optimize for animated or static text. */
          public val textMotion: TextMotion?
              get() = this.paragraphStyle.textMotion

          override fun equals(other: Any?): Boolean {
              if (this === other) return true
              if (other !is TextStyle) return false

              if (spanStyle != other.spanStyle) return false
              if (paragraphStyle != other.paragraphStyle) return false
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1500-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1500
    endLine: 1534
    sha256: 4d71720de51be14621acd6e31334d752cef1c9b6584357b430fed6c071895afd
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
              return true
          }

          /**
           * Returns true if text layout affecting attributes between this [TextStyle] and other are the
           * same.
           *
           * The attributes that do not require a layout change are color, [textDecoration] and shadow.
           *
           * Majority of attributes change text layout, and examples are line height, font properties,
           * font size, locale etc.
           *
           * This function can be used to identify if a new text layout is required for a given
           * [TextStyle].
           *
           * @param other The [TextStyle] to compare to.
           */
          public fun hasSameLayoutAffectingAttributes(other: TextStyle): Boolean {
              return (this === other) ||
                  (paragraphStyle == other.paragraphStyle &&
                      spanStyle.hasSameLayoutAffectingAttributes(other.spanStyle))
          }

          public fun hasSameDrawAffectingAttributes(other: TextStyle): Boolean {
              return (this === other) || (spanStyle.hasSameNonLayoutAttributes(other.spanStyle))
          }

          override fun hashCode(): Int {
              var result = spanStyle.hashCode()
              result = 31 * result + paragraphStyle.hashCode()
              // platformStyle is strictly derived from spanStyle.platformStyle and
              // paragraphStyle.platformStyle, which are already folded into their packed hashes.
              return result
          }
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1535-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1535
    endLine: 1569
    sha256: 897a15fe59966be7e337a9f8454dd93944b919d9e38623f34b4c62bee6c5444a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
      
          internal fun hashCodeLayoutAffectingAttributes(): Int {
              var result = spanStyle.hashCodeLayoutAffectingAttributes()
              result = 31 * result + paragraphStyle.hashCode()
              // platformStyle is strictly a function of (spanStyle.platformStyle,
              // paragraphStyle.platformStyle), which are already hashed via
              // SpanStyle.LAYOUT_BITS (HAS_PLATFORM_STYLE) and ParagraphStyle.bits (PLATFORM_STYLE_MASK).
              // Any future PlatformTextStyle-only field added to TextStyle must also update
              // hasSameLayoutAffectingAttributes and hashCodeLayoutAffectingAttributes.
              return result
          }

          override fun toString(): String {
              return "TextStyle(" +
                  "color=$color, " +
                  "brush=$brush, " +
                  "alpha=$alpha, " +
                  "fontSize=$fontSize, " +
                  "fontWeight=$fontWeight, " +
                  "fontStyle=$fontStyle, " +
                  "fontSynthesis=$fontSynthesis, " +
                  "fontFamily=$fontFamily, " +
                  "fontFeatureSettings=$fontFeatureSettings, " +
                  "letterSpacing=$letterSpacing, " +
                  "baselineShift=$baselineShift, " +
                  "textGeometricTransform=$textGeometricTransform, " +
                  "localeList=$localeList, " +
                  "background=$background, " +
                  "textDecoration=$textDecoration, " +
                  "shadow=$shadow, " +
                  "drawStyle=$drawStyle, " +
                  "textAlign=$textAlign, " +
                  "textDirection=$textDirection, " +
                  "lineHeight=$lineHeight, " +
                  "textIndent=$textIndent, " +
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1570-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1570
    endLine: 1604
    sha256: 0f6c579a5923c365fc7a5391de1f42b4ad89d9f0a832cd5753c5f29819dfff7b
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  "platformStyle=$platformStyle, " +
                  "lineHeightStyle=$lineHeightStyle, " +
                  "lineBreak=$lineBreak, " +
                  "hyphens=$hyphens, " +
                  "textMotion=$textMotion" +
                  ")"
          }

          public companion object {
              /** Constant for default text style. */
              @Stable public val Default: TextStyle = TextStyle()
          }
      }

      /**
       * Interpolate between two text styles.
       *
       * This will not work well if the styles don't set the same fields.
       *
       * The [fraction] argument represents position on the timeline, with 0.0 meaning that the
       * interpolation has not started, returning [start] (or something equivalent to [start]), 1.0
       * meaning that the interpolation has finished, returning [stop] (or something equivalent to
       * [stop]), and values in between meaning that the interpolation is at the relevant point on the
       * timeline between [start] and [stop]. The interpolation can be extrapolated beyond 0.0 and 1.0, so
       * negative values and values greater than 1.0 are valid.
       */
      public fun lerp(start: TextStyle, stop: TextStyle, fraction: Float): TextStyle {
          val lerpedSpan = lerp(start.toSpanStyle(), stop.toSpanStyle(), fraction)
          val lerpedPara = lerp(start.toParagraphStyle(), stop.toParagraphStyle(), fraction)
          return TextStyle(
              spanStyle = lerpedSpan,
              paragraphStyle = lerpedPara,
              platformStyle =
                  selectOrCreatePlatformStyle(
                      spanStyle = lerpedSpan,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1605-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1605
    endLine: 1639
    sha256: 9bc6e9b8f47fcd75f0708e07428b6a8a9faa7da03d105546bbe427850e3c6cec
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      paragraphStyle = lerpedPara,
                      primaryCandidate = if (fraction < 0.5f) start.platformStyle else stop.platformStyle,
                      secondaryCandidate =
                          if (fraction < 0.5f) stop.platformStyle else start.platformStyle,
                  ),
          )
      }

      private object ResolvedDefaultTextStyles {
          @JvmField
          val Ltr =
              TextStyle(
                  BoxedStyleValues.ResolvedDefaultSpanStyle,
                  BoxedStyleValues.ResolvedDefaultParagraphStyleLtr,
              )

          @JvmField
          val Rtl =
              TextStyle(
                  BoxedStyleValues.ResolvedDefaultSpanStyle,
                  BoxedStyleValues.ResolvedDefaultParagraphStyleRtl,
              )
      }

      /**
       * Fills missing values in [TextStyle] with default values and resolve [TextDirection].
       *
       * This function will fill all null or [TextUnit.Unspecified] field with actual values.
       *
       * @param style a text style to be resolved
       * @param direction a layout direction to be used for resolving text layout direction algorithm
       * @return resolved text style.
       */
      public fun resolveDefaults(style: TextStyle, direction: LayoutDirection): TextStyle {
          if (style === TextStyle.Default) {
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1640-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1640
    endLine: 1674
    sha256: 2321ce853db0387429bd92abee71ccb931ecd0a893b7291ff83157a06fa6c6c3
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return if (direction == LayoutDirection.Ltr) {
                  ResolvedDefaultTextStyles.Ltr
              } else {
                  ResolvedDefaultTextStyles.Rtl
              }
          }
          val resolvedSpan = resolveSpanStyleDefaults(style.spanStyle)
          val resolvedPara = resolveParagraphStyleDefaults(style.paragraphStyle, direction)
          if (resolvedSpan === style.spanStyle && resolvedPara === style.paragraphStyle) {
              return style
          }
          if (resolvedSpan === BoxedStyleValues.ResolvedDefaultSpanStyle && style.platformStyle == null) {
              if (
                  direction == LayoutDirection.Ltr &&
                      resolvedPara === BoxedStyleValues.ResolvedDefaultParagraphStyleLtr
              ) {
                  return ResolvedDefaultTextStyles.Ltr
              }
              if (
                  direction == LayoutDirection.Rtl &&
                      resolvedPara === BoxedStyleValues.ResolvedDefaultParagraphStyleRtl
              ) {
                  return ResolvedDefaultTextStyles.Rtl
              }
          }
          return TextStyle(
              spanStyle = resolvedSpan,
              paragraphStyle = resolvedPara,
              platformStyle = style.platformStyle,
          )
      }

      /** If [textDirection] is null returns a [TextDirection] based on [layoutDirection]. */
      internal fun resolveTextDirection(
          layoutDirection: LayoutDirection,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1675-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1675
    endLine: 1709
    sha256: 0ce2c4e58524b3445798d5422edc4fe3297c11c63a10d1b47bc7d1e11afd0a20
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
          textDirection: TextDirection,
      ): TextDirection {
          // Each arm uses an inner if-else (single reference compare against LayoutDirection.Ltr) rather
          // than compound `when` conditions, which would emit extra branch targets and repeated loads.
          return when (textDirection) {
              TextDirection.Content ->
                  if (layoutDirection == LayoutDirection.Ltr) {
                      TextDirection.ContentOrLtr
                  } else {
                      TextDirection.ContentOrRtl
                  }
              TextDirection.Unspecified ->
                  if (layoutDirection == LayoutDirection.Ltr) {
                      TextDirection.Ltr
                  } else {
                      TextDirection.Rtl
                  }
              else -> textDirection
          }
      }

      private fun selectOrCreatePlatformStyle(
          spanStyle: SpanStyle,
          paragraphStyle: ParagraphStyle,
          primaryCandidate: PlatformTextStyle?,
          secondaryCandidate: PlatformTextStyle?,
      ): PlatformTextStyle? {
          if (primaryCandidate == null && secondaryCandidate == null) return null
          val spanPlatform = spanStyle.platformStyle
          val paraPlatform = paragraphStyle.platformStyle
          if (spanPlatform == null && paraPlatform == null) return null
          return when {
              primaryCandidate != null &&
                  spanPlatform == primaryCandidate.spanStyle &&
                  paraPlatform == primaryCandidate.paragraphStyle -> primaryCandidate
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1710-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 0966d8638100b9da34418c066c9e4d82ac92d291
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 1710
    endLine: 1727
    sha256: b2316e8e88b20e638241e0d40ef94787b70387427f94e5acabf389e023e00b4d
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2
              secondaryCandidate != null &&
                  spanPlatform == secondaryCandidate.spanStyle &&
                  paraPlatform == secondaryCandidate.paragraphStyle -> secondaryCandidate
              else -> createPlatformTextStyleInternal(spanPlatform, paraPlatform)
          }
      }

      private fun createPlatformTextStyleInternal(
          platformSpanStyle: PlatformSpanStyle?,
          platformParagraphStyle: PlatformParagraphStyle?,
      ): PlatformTextStyle? {
          return if (platformSpanStyle == null && platformParagraphStyle == null) {
              null
          } else {
              createPlatformTextStyle(platformSpanStyle, platformParagraphStyle)
          }
      }
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-176-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 176
    endLine: 210
    sha256: 4da5236d9cf2cceab2994b700350bba3e07b42cb9ae6e620a197c8083dd1aee8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  fontSynthesis = fontSynthesis,
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = platformStyle?.spanStyle,
                  drawStyle = null,
              ),
              createParagraphStyle(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle?.paragraphStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = LineBreak.Unspecified,
                  hyphens = Hyphens.Unspecified,
                  textMotion = null,
              ),
              platformStyle = platformStyle,
          )

          /**
           * Styling configuration for a `Text`.
           *
           * @sample androidx.compose.ui.text.samples.TextStyleSample
           * @param color The text color.
           * @param fontSize The size of glyphs to use when painting the text. This may be
           *   [TextUnit.Unspecified] for inheriting from another [TextStyle].
           * @param fontWeight The typeface thickness to use when painting the text (e.g., bold).
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-211-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 211
    endLine: 239
    sha256: 8b85a75fcf8635f0497d76d239d500f69f61c4378c3f9844872135985b138926
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @param fontStyle The typeface variant to use when drawing the letters (e.g., italic).
           * @param fontSynthesis Whether to synthesize font weight and/or style when the requested weight
           *   or style cannot be found in the provided font family.
           * @param fontFamily The font family to be used when rendering the text.
           * @param fontFeatureSettings The advanced typography settings provided by font. The format is
           *   the same as the CSS font-feature-settings attribute:
           *   https://www.w3.org/TR/css-fonts-3/#font-feature-settings-prop
           * @param letterSpacing The amount of space to add between each letter.
           * @param baselineShift The amount by which the text is shifted up from the current baseline.
           * @param textGeometricTransform The geometric transformation applied the text.
           * @param localeList The locale list used to select region-specific glyphs.
           * @param background The background color for the text.
           * @param textDecoration The decorations to paint on the text (e.g., an underline).
           * @param shadow The shadow effect applied on the text.
           * @param textAlign The alignment of the text within the lines of the paragraph.
           * @param textDirection The algorithm to be used to resolve the final text and paragraph
           *   direction: Left To Right or Right To Left. If no value is provided the system will use the
           *   [LayoutDirection] as the primary signal.
           * @param lineHeight Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM.
           * @param textIndent The indentation of the paragraph.
           * @param platformStyle Platform specific [TextStyle] parameters.
           * @param lineHeightStyle the configuration for line height such as vertical alignment of the
           *   line, whether to apply additional space as a result of line height to top of first line top
           *   and bottom of last line. The configuration is applied only when a [lineHeight] is defined.
           *   When null, [LineHeightStyle.Default] is used.
           * @param lineBreak The line breaking configuration for the text.
           * @param hyphens The configuration of hyphenation.
           */
          @Deprecated(
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-240-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 240
    endLine: 274
    sha256: c41c6ae96ae4210b7ada9b351150e5020d4ba0d7f359cd6f039e7bfdadda3988
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              "TextStyle constructors that do not take new stable parameters " +
                  "like TextMotion are deprecated. Please use the new stable " +
                  "constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformTextStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak? = null,
              hyphens: Hyphens? = null,
          ) : this(
              createSpanStyle(
                  color = color,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
                  fontStyle = fontStyle,
                  fontSynthesis = fontSynthesis,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-275-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 275
    endLine: 309
    sha256: 733a6cabc53adbb0e86045afbca67bc9c9b8f135ad471b88ede79d14373b12a5
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = platformStyle?.spanStyle,
              ),
              createParagraphStyle(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle?.paragraphStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak ?: LineBreak.Unspecified,
                  hyphens = hyphens ?: Hyphens.Unspecified,
              ),
              platformStyle = platformStyle,
          )

          @Deprecated(
              "TextStyle constructors that take nullable TextAlign, " +
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-310-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 310
    endLine: 344
    sha256: 0d2f5ebbcfe2d46006aa5c56d647c824b4911e082c759021f1282b9e64cda967
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              drawStyle: DrawStyle? = null,
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformTextStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak? = null,
              hyphens: Hyphens? = null,
              textMotion: TextMotion? = null,
          ) : this(
              createSpanStyle(
                  color = color,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
                  fontStyle = fontStyle,
                  fontSynthesis = fontSynthesis,
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-345-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 345
    endLine: 379
    sha256: 42a856f2723ad4c70ec8db8fd35fae1ab285bdd4cf4be17a9324d932f4f2771c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = platformStyle?.spanStyle,
                  drawStyle = drawStyle,
              ),
              createParagraphStyle(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle?.paragraphStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak ?: LineBreak.Unspecified,
                  hyphens = hyphens ?: Hyphens.Unspecified,
                  textMotion = textMotion,
              ),
              platformStyle = platformStyle,
          )

          /**
           * Styling configuration for text.
           *
           * @sample androidx.compose.ui.text.samples.TextStyleSample
           * @param color color to apply to the text
           * @param fontSize glyph size. If [TextUnit.Unspecified], inherits size from parent or default
           *   style.
           * @param fontWeight typeface thickness (e.g., bold)
           * @param fontStyle typeface variant (e.g., italic)
           * @param fontSynthesis font synthesis rules to fallback to bold/italic if the requested style
           *   is missing in [fontFamily]
           * @param fontFamily font family for rendering
           * @param fontFeatureSettings advanced font features in CSS format (e.g., "smcp" for small caps)
           * @param letterSpacing amount of space (in SP or EM) to add between letters. If
           *   [TextUnit.Unspecified], inherits from parent.
           * @param baselineShift vertical shift amount from the baseline (e.g., for superscript or
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-36-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 36
    endLine: 70
    sha256: 01f79209164b0ac0ae0cb6a42d928b8a4175a0e7e27ea8ee21611615aa8b2537
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |-
      import androidx.compose.ui.text.style.TextDirection
      import androidx.compose.ui.text.style.TextGeometricTransform
      import androidx.compose.ui.text.style.TextIndent
      import androidx.compose.ui.text.style.TextMotion
      import androidx.compose.ui.unit.LayoutDirection
      import androidx.compose.ui.unit.TextUnit
      import kotlin.jvm.JvmField
      import kotlin.jvm.JvmName

      /**
       * Styling configuration for text.
       *
       * @sample androidx.compose.ui.text.samples.TextStyleSample
       * @sample androidx.compose.ui.text.samples.TextStyleBrushSample
       * @param platformStyle platform specific [TextStyle] parameters
       * @see AnnotatedString
       * @see SpanStyle
       * @see ParagraphStyle
       */
      // Maintainer note: When adding a new constructor or copy parameter, make sure to add a test case to
      // TextStyleInvalidationTest to ensure the correct phase(s) get invalidated.
      @Immutable
      public class TextStyle
      internal constructor(
          internal val spanStyle: SpanStyle,
          internal val paragraphStyle: ParagraphStyle,
          platformStyle: PlatformTextStyle? = null,
      ) {
          public val platformStyle: PlatformTextStyle? =
              if (
                  platformStyle != null &&
                      platformStyle.spanStyle == null &&
                      platformStyle.paragraphStyle == null
              ) {
                  null
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-380-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 380
    endLine: 414
    sha256: c9d816b614523bdd77bfe940fd17944ee14789685d952886780263fcf240e336
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           *   subscript)
           * @param textGeometricTransform geometric transformation to apply
           * @param localeList locale list for region-specific glyphs
           * @param background color of background rectangle covering entire line height from start to end
           * @param textDecoration decorations (e.g., underline)
           * @param shadow shadow effect
           * @param drawStyle drawing style (fill or stroke)
           * @param textAlign alignment of the text within the lines of the paragraph.
           * @param textDirection [TextDirection] direction resolution algorithm, defaults to
           *   [LayoutDirection] signal
           * @param lineHeight line height
           * @param textIndent paragraph indentation
           * @param platformStyle platform-specific parameters
           * @param lineHeightStyle line height distribution configuration
           * @param lineBreak line breaking rules
           * @param hyphens hyphenation configuration.
           * @param textMotion [TextMotion] character placement optimization
           */
          public constructor(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              drawStyle: DrawStyle? = null,
              textAlign: TextAlign = TextAlign.Unspecified,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-415-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 415
    endLine: 449
    sha256: a43c6b67cbb435fe677ce72c798ac15462c958f4b7cf2cbe65f03758b42eaa05
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textDirection: TextDirection = TextDirection.Unspecified,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformTextStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak = LineBreak.Unspecified,
              hyphens: Hyphens = Hyphens.Unspecified,
              textMotion: TextMotion? = null,
          ) : this(
              createSpanStyle(
                  color = color,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
                  fontStyle = fontStyle,
                  fontSynthesis = fontSynthesis,
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = platformStyle?.spanStyle,
                  drawStyle = drawStyle,
              ),
              createParagraphStyle(
                  textAlign = textAlign,
                  textDirection = textDirection,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle?.paragraphStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-450-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 450
    endLine: 484
    sha256: 74e433ba4d00b7eeaaaad7fd3e9952373dfa94e8800be1911d958a21f73143f1
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  hyphens = hyphens,
                  textMotion = textMotion,
              ),
              platformStyle = platformStyle,
          )

          /**
           * Styling configuration for text.
           *
           * @sample androidx.compose.ui.text.samples.TextStyleBrushSample
           * @param brush [Brush] for painting text, null for unspecified
           * @param alpha opacity applied to [brush] (0.0 to 1.0)
           * @param fontSize glyph size. If [TextUnit.Unspecified], inherits size from parent or default
           *   style.
           * @param fontWeight typeface thickness (e.g., bold)
           * @param fontStyle typeface variant (e.g., italic)
           * @param fontSynthesis font synthesis rules to fallback to bold/italic if the requested style
           *   is missing in [fontFamily]
           * @param fontFamily font family for rendering
           * @param fontFeatureSettings advanced font features in CSS format (e.g., "smcp" for small caps)
           * @param letterSpacing amount of space (in SP or EM) to add between letters. If
           *   [TextUnit.Unspecified], inherits from parent.
           * @param baselineShift vertical shift amount from the baseline (e.g., for superscript or
           *   subscript)
           * @param textGeometricTransform geometric transformation to apply
           * @param localeList locale list for region-specific glyphs
           * @param background color of background rectangle covering entire line height from start to end
           * @param textDecoration decorations (e.g., underline)
           * @param shadow shadow effect
           * @param drawStyle drawing style (fill or stroke)
           * @param textAlign alignment of the text within the lines of the paragraph.
           * @param textDirection [TextDirection] direction resolution algorithm, defaults to
           *   [LayoutDirection] signal
           * @param lineHeight line height
           * @param textIndent paragraph indentation
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-485-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 485
    endLine: 519
    sha256: 439396109b9ae168ecfcd18012a79f874615c4b43bdbcfad4b3f1a2ac1737a6c
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * @param platformStyle platform-specific parameters
           * @param lineHeightStyle line height distribution configuration
           * @param lineBreak line breaking rules
           * @param hyphens hyphenation configuration.
           * @param textMotion [TextMotion] character placement optimization
           */
          public constructor(
              brush: Brush?,
              alpha: Float = Float.NaN,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              drawStyle: DrawStyle? = null,
              textAlign: TextAlign = TextAlign.Unspecified,
              textDirection: TextDirection = TextDirection.Unspecified,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformTextStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak = LineBreak.Unspecified,
              hyphens: Hyphens = Hyphens.Unspecified,
              textMotion: TextMotion? = null,
          ) : this(
              createSpanStyle(
                  brush = brush,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-520-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 520
    endLine: 554
    sha256: 39ba1287590128a55621ff207fdedc5f86f1af2edd5dcca042c7f097bce8abef
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  alpha = alpha,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
                  fontStyle = fontStyle,
                  fontSynthesis = fontSynthesis,
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = platformStyle?.spanStyle,
                  drawStyle = drawStyle,
              ),
              createParagraphStyle(
                  textAlign = textAlign,
                  textDirection = textDirection,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle?.paragraphStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak,
                  hyphens = hyphens,
                  textMotion = textMotion,
              ),
              platformStyle = platformStyle,
          )

          @Deprecated(
              "TextStyle constructors that take nullable TextAlign, " +
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-555-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 555
    endLine: 589
    sha256: fdeb888634e1af256f96e0d230604e4a07a3d1ee6a5f47f651239e2b414688db
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              brush: Brush?,
              alpha: Float = Float.NaN,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              drawStyle: DrawStyle? = null,
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              platformStyle: PlatformTextStyle? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak? = null,
              hyphens: Hyphens? = null,
              textMotion: TextMotion? = null,
          ) : this(
              createSpanStyle(
                  brush = brush,
                  alpha = alpha,
                  fontSize = fontSize,
                  fontWeight = fontWeight,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-590-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 590
    endLine: 624
    sha256: e01c010e5c234902e910c689f791371d6e03351c263880520b640ff30d242dd6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  fontStyle = fontStyle,
                  fontSynthesis = fontSynthesis,
                  fontFamily = fontFamily,
                  fontFeatureSettings = fontFeatureSettings,
                  letterSpacing = letterSpacing,
                  baselineShift = baselineShift,
                  textGeometricTransform = textGeometricTransform,
                  localeList = localeList,
                  background = background,
                  textDecoration = textDecoration,
                  shadow = shadow,
                  platformStyle = platformStyle?.spanStyle,
                  drawStyle = drawStyle,
              ),
              createParagraphStyle(
                  textAlign = textAlign ?: TextAlign.Unspecified,
                  textDirection = textDirection ?: TextDirection.Unspecified,
                  lineHeight = lineHeight,
                  textIndent = textIndent,
                  platformStyle = platformStyle?.paragraphStyle,
                  lineHeightStyle = lineHeightStyle,
                  lineBreak = lineBreak ?: LineBreak.Unspecified,
                  hyphens = hyphens ?: Hyphens.Unspecified,
                  textMotion = textMotion,
              ),
              platformStyle = platformStyle,
          )

          @Stable public fun toSpanStyle(): SpanStyle = spanStyle

          @Stable public fun toParagraphStyle(): ParagraphStyle = paragraphStyle

          /**
           * Merges this style with [other].
           *
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-625-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 625
    endLine: 659
    sha256: cfce90750d9d0b9f0dcbda64af4f1add0b89eeecab0c70e2007133f320bd19b7
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * Properties of [other] take precedence when they are not unspecified (e.g.
           * [Color.Unspecified]). Returns this if [other] is null or [TextStyle.Default].
           *
           * @param other style to merge
           */
          @Stable
          public fun merge(other: TextStyle? = null): TextStyle {
              if (other == null || other === Default || other === this) return this
              if (this === Default) return other
              val mergedSpan = spanStyle.merge(other.spanStyle)
              val mergedPara = paragraphStyle.merge(other.paragraphStyle)
              if (mergedSpan === spanStyle && mergedPara === paragraphStyle) return this
              if (mergedSpan === other.spanStyle && mergedPara === other.paragraphStyle) return other
              return TextStyle(
                  spanStyle = mergedSpan,
                  paragraphStyle = mergedPara,
                  platformStyle = mergePlatformStyle(mergedSpan, mergedPara, other.platformStyle),
              )
          }

          private fun mergePlatformStyle(
              mergedSpan: SpanStyle,
              mergedPara: ParagraphStyle,
              otherPlatform: PlatformTextStyle?,
          ): PlatformTextStyle? =
              selectOrCreatePlatformStyle(
                  spanStyle = mergedSpan,
                  paragraphStyle = mergedPara,
                  primaryCandidate = otherPlatform,
                  secondaryCandidate = this.platformStyle,
              )

          /**
           * Merges this style with individual styling parameters.
           *
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-660-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 660
    endLine: 694
    sha256: b6813d9de164f250ea8338b590f6b3643f218471f4107f0d410fab8b30ff7515
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
           * Similar to [merge] but avoids allocation if parameters are default.
           *
           * Always use this method over the [merge] (taking [TextStyle]) overload when you do not already
           * have a [TextStyle] allocated. Prefer this over [copy] when building a theming system and
           * applying styling information to a specific usage.
           *
           * Example:
           * - `this.color` = [Color.Unspecified], param `color` = [Color.Red] -> result [Color.Red]
           * - `this.color` = [Color.Red], param `color` = [Color.Unspecified] -> result [Color.Red]
           * - `this.color` = [Color.Red], param `color` = [Color.Blue] -> result [Color.Blue]
           *
           * @see merge
           */
          @Stable
          public fun merge(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              drawStyle: DrawStyle? = null,
              textAlign: TextAlign = TextAlign.Unspecified,
              textDirection: TextDirection = TextDirection.Unspecified,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              lineHeightStyle: LineHeightStyle? = null,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-695-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 695
    endLine: 729
    sha256: 95fadeb33fbbd8db07b29b6ab9761cb9c90f1c003a65f158fdaf93c6a5c67688
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              lineBreak: LineBreak = LineBreak.Unspecified,
              hyphens: Hyphens = Hyphens.Unspecified,
              platformStyle: PlatformTextStyle? = null,
              textMotion: TextMotion? = null,
          ): TextStyle {
              val mergedSpanStyle: SpanStyle =
                  spanStyle.fastMerge(
                      color = color,
                      brush = null,
                      alpha = Float.NaN,
                      fontSize = fontSize,
                      fontWeight = fontWeight,
                      fontStyle = fontStyle,
                      fontSynthesis = fontSynthesis,
                      fontFamily = fontFamily,
                      fontFeatureSettings = fontFeatureSettings,
                      letterSpacing = letterSpacing,
                      baselineShift = baselineShift,
                      textGeometricTransform = textGeometricTransform,
                      localeList = localeList,
                      background = background,
                      textDecoration = textDecoration,
                      shadow = shadow,
                      platformStyle = platformStyle?.spanStyle,
                      drawStyle = drawStyle,
                  )
              val mergedParagraphStyle: ParagraphStyle =
                  paragraphStyle.fastMerge(
                      textAlign = textAlign,
                      textDirection = textDirection,
                      lineHeight = lineHeight,
                      textIndent = textIndent,
                      platformStyle = platformStyle?.paragraphStyle,
                      lineHeightStyle = lineHeightStyle,
                      lineBreak = lineBreak,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-71-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 71
    endLine: 105
    sha256: fbca9390a37a2d62b567564433280b8a5dac5a270fddcd936325842aacc164ce
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              } else {
                  platformStyle
              }

          internal constructor(
              spanStyle: SpanStyle,
              paragraphStyle: ParagraphStyle,
          ) : this(
              spanStyle = spanStyle,
              paragraphStyle = paragraphStyle,
              platformStyle =
                  createPlatformTextStyleInternal(spanStyle.platformStyle, paragraphStyle.platformStyle),
          )

          @Deprecated(
              "TextStyle constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public constructor(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-730-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 730
    endLine: 764
    sha256: f759132243843a5a7d76b30b81aaf3921d2aadda6e9aba1e22862f63f3f5cada
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      hyphens = hyphens,
                      textMotion = textMotion,
                  )
              if (spanStyle === mergedSpanStyle && paragraphStyle === mergedParagraphStyle) {
                  return this
              }
              return TextStyle(
                  spanStyle = mergedSpanStyle,
                  paragraphStyle = mergedParagraphStyle,
                  platformStyle =
                      mergePlatformStyle(mergedSpanStyle, mergedParagraphStyle, platformStyle),
              )
          }

          @Deprecated(
              "merge that takes nullable TextAlign, " +
                  "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
                  "where these parameters are non-nullable. Null value has been replaced by a special " +
                  "Unspecified object for performance reason.",
              level = DeprecationLevel.HIDDEN,
          )
          @Stable
          public fun merge(
              color: Color = Color.Unspecified,
              fontSize: TextUnit = TextUnit.Unspecified,
              fontWeight: FontWeight? = null,
              fontStyle: FontStyle? = null,
              fontSynthesis: FontSynthesis? = null,
              fontFamily: FontFamily? = null,
              fontFeatureSettings: String? = null,
              letterSpacing: TextUnit = TextUnit.Unspecified,
              baselineShift: BaselineShift? = null,
              textGeometricTransform: TextGeometricTransform? = null,
              localeList: LocaleList? = null,
              background: Color = Color.Unspecified,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-765-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 765
    endLine: 799
    sha256: 127f54806b859eb6ae8dd159bfe8ce7cb849de006dab0dc48bce5af23f0a9cb6
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textDecoration: TextDecoration? = null,
              shadow: Shadow? = null,
              drawStyle: DrawStyle? = null,
              textAlign: TextAlign? = null,
              textDirection: TextDirection? = null,
              lineHeight: TextUnit = TextUnit.Unspecified,
              textIndent: TextIndent? = null,
              lineHeightStyle: LineHeightStyle? = null,
              lineBreak: LineBreak? = null,
              hyphens: Hyphens? = null,
              platformStyle: PlatformTextStyle? = null,
              textMotion: TextMotion? = null,
          ): TextStyle {
              val mergedSpanStyle: SpanStyle =
                  spanStyle.fastMerge(
                      color = color,
                      brush = null,
                      alpha = Float.NaN,
                      fontSize = fontSize,
                      fontWeight = fontWeight,
                      fontStyle = fontStyle,
                      fontSynthesis = fontSynthesis,
                      fontFamily = fontFamily,
                      fontFeatureSettings = fontFeatureSettings,
                      letterSpacing = letterSpacing,
                      baselineShift = baselineShift,
                      textGeometricTransform = textGeometricTransform,
                      localeList = localeList,
                      background = background,
                      textDecoration = textDecoration,
                      shadow = shadow,
                      platformStyle = platformStyle?.spanStyle,
                      drawStyle = drawStyle,
                  )
              val mergedParagraphStyle: ParagraphStyle =
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-800-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 800
    endLine: 834
    sha256: ab4640ea461419f1a7376772716fb2fe6a64b17c7c074b40c5fc0176830a684a
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                  paragraphStyle.fastMerge(
                      textAlign = textAlign ?: TextAlign.Unspecified,
                      textDirection = textDirection ?: TextDirection.Unspecified,
                      lineHeight = lineHeight,
                      textIndent = textIndent,
                      platformStyle = platformStyle?.paragraphStyle,
                      lineHeightStyle = lineHeightStyle,
                      lineBreak = lineBreak ?: LineBreak.Unspecified,
                      hyphens = hyphens ?: Hyphens.Unspecified,
                      textMotion = textMotion,
                  )
              if (spanStyle === mergedSpanStyle && paragraphStyle === mergedParagraphStyle) {
                  return this
              }
              return TextStyle(
                  spanStyle = mergedSpanStyle,
                  paragraphStyle = mergedParagraphStyle,
                  platformStyle =
                      mergePlatformStyle(mergedSpanStyle, mergedParagraphStyle, platformStyle),
              )
          }

          /**
           * Returns a new text style that is a combination of this style and the given [other] style.
           *
           * @see merge
           */
          @Stable
          public fun merge(other: SpanStyle): TextStyle {
              val mergedSpan = spanStyle.merge(other)
              if (mergedSpan === spanStyle) return this
              val mergedPlatform =
                  if (
                      other.platformStyle == null || mergedSpan.platformStyle == spanStyle.platformStyle
                  ) {
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-835-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 835
    endLine: 869
    sha256: ed376b06c54281f544fd2c7bad68d7488e1e20cf1354fc6ccbf6f857a5bda7e8
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                      this.platformStyle
                  } else {
                      createPlatformTextStyleInternal(
                          mergedSpan.platformStyle,
                          paragraphStyle.platformStyle,
                      )
                  }
              return TextStyle(
                  spanStyle = mergedSpan,
                  paragraphStyle = paragraphStyle,
                  platformStyle = mergedPlatform,
              )
          }

          /**
           * Returns a new text style that is a combination of this style and the given [other] style.
           *
           * @see merge
           */
          @Stable
          public fun merge(other: ParagraphStyle): TextStyle {
              val mergedPara = paragraphStyle.merge(other)
              if (mergedPara === paragraphStyle) return this
              val mergedPlatform =
                  if (
                      other.platformStyle == null ||
                          mergedPara.platformStyle == paragraphStyle.platformStyle
                  ) {
                      this.platformStyle
                  } else {
                      createPlatformTextStyleInternal(
                          spanStyle.platformStyle,
                          mergedPara.platformStyle,
                      )
                  }
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-870-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 870
    endLine: 904
    sha256: 7805b195e9d1b2b48278f772ce65b742bc0aaf0c4a18561a74d84771830f8f77
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return TextStyle(
                  spanStyle = spanStyle,
                  paragraphStyle = mergedPara,
                  platformStyle = mergedPlatform,
              )
          }

          /** Plus operator overload that applies a [merge]. */
          @Stable public operator fun plus(other: TextStyle): TextStyle = this.merge(other)

          /** Plus operator overload that applies a [merge]. */
          @Stable public operator fun plus(other: ParagraphStyle): TextStyle = this.merge(other)

          /** Plus operator overload that applies a [merge]. */
          @Stable public operator fun plus(other: SpanStyle): TextStyle = this.merge(other)

          @Deprecated(
              "TextStyle copy constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "copy constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              color: Color = this.spanStyle.color,
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-905-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 905
    endLine: 939
    sha256: 6f204eaea7920f28c664b9a8b48e0842d499c230759cdaadfb9c08f4b161ada9
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              textAlign: TextAlign? = this.paragraphStyle.textAlign,
              textDirection: TextDirection? = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
          ): TextStyle {
              return TextStyle(
                  spanStyle =
                      // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                      this.spanStyle.copy(
                          color = color,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
                          fontFeatureSettings = fontFeatureSettings,
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
                          textDecoration = textDecoration,
                          shadow = shadow,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign ?: TextAlign.Unspecified,
                          textDirection = textDirection ?: TextDirection.Unspecified,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = this.paragraphStyle.platformStyle,
                          lineHeightStyle = this.lineHeightStyle,
                          lineBreak = this.lineBreak,
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-940-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 940
    endLine: 974
    sha256: 1b07ef5ea58b9606dbd2dfc423d43e5c7f95a48ef6977fea5b0f6d357e137795
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
                          hyphens = this.hyphens,
                          textMotion = this.textMotion,
                      ),
                  platformStyle = this.platformStyle,
              )
          }

          @Deprecated(
              "TextStyle copy constructors that do not take new stable parameters " +
                  "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
                  "copy constructor.",
              level = DeprecationLevel.HIDDEN,
          )
          public fun copy(
              color: Color = this.spanStyle.color,
              fontSize: TextUnit = this.spanStyle.fontSize,
              fontWeight: FontWeight? = this.spanStyle.fontWeight,
              fontStyle: FontStyle? = this.spanStyle.fontStyle,
              fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
              fontFamily: FontFamily? = this.spanStyle.fontFamily,
              fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
              letterSpacing: TextUnit = this.spanStyle.letterSpacing,
              baselineShift: BaselineShift? = this.spanStyle.baselineShift,
              textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
              localeList: LocaleList? = this.spanStyle.localeList,
              background: Color = this.spanStyle.background,
              textDecoration: TextDecoration? = this.spanStyle.textDecoration,
              shadow: Shadow? = this.spanStyle.shadow,
              textAlign: TextAlign? = this.paragraphStyle.textAlign,
              textDirection: TextDirection? = this.paragraphStyle.textDirection,
              lineHeight: TextUnit = this.paragraphStyle.lineHeight,
              textIndent: TextIndent? = this.paragraphStyle.textIndent,
              platformStyle: PlatformTextStyle? = this.platformStyle,
              lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
          ): TextStyle {
  - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-975-source
    kind: code
    resource: https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    revision: 601f27cca03041eb8af7099fad8f20e3a0e13e9d
    path: compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt
    startLine: 975
    endLine: 1009
    sha256: 58eb2c4abe20a7f4c616562622c7798abe376a402fa94b193fed4441632bc155
    license: Apache-2.0 (https://android.googlesource.com/platform/frameworks/support/+/refs/heads/androidx-main/LICENSE.txt)
    excerpt: |2-
              return TextStyle(
                  spanStyle =
                      // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                      this.spanStyle.copy(
                          color = color,
                          fontSize = fontSize,
                          fontWeight = fontWeight,
                          fontStyle = fontStyle,
                          fontSynthesis = fontSynthesis,
                          fontFamily = fontFamily,
                          fontFeatureSettings = fontFeatureSettings,
                          letterSpacing = letterSpacing,
                          baselineShift = baselineShift,
                          textGeometricTransform = textGeometricTransform,
                          localeList = localeList,
                          background = background,
                          textDecoration = textDecoration,
                          shadow = shadow,
                          platformStyle = platformStyle?.spanStyle,
                      ),
                  paragraphStyle =
                      createParagraphStyle(
                          textAlign = textAlign ?: TextAlign.Unspecified,
                          textDirection = textDirection ?: TextDirection.Unspecified,
                          lineHeight = lineHeight,
                          textIndent = textIndent,
                          platformStyle = platformStyle?.paragraphStyle,
                          lineHeightStyle = lineHeightStyle,
                          lineBreak = this.lineBreak,
                          hyphens = this.hyphens,
                          textMotion = this.textMotion,
                      ),
                  platformStyle = platformStyle,
              )
          }
compose:
  id: live-androidx-ui-ui-text-ui-text-textstyle
  artifact: androidx.compose.ui:ui-text
  fqn: androidx.compose.ui.text
  sections:
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1
      title: androidx.compose.ui.text TextStyle.kt source (lines 1–35)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1010
      title: androidx.compose.ui.text TextStyle.kt source (lines 1010–1044)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1010-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1045
      title: androidx.compose.ui.text TextStyle.kt source (lines 1045–1079)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1045-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-106
      title: androidx.compose.ui.text TextStyle.kt source (lines 106–140)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-106-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1080
      title: androidx.compose.ui.text TextStyle.kt source (lines 1080–1114)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1080-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1115
      title: androidx.compose.ui.text TextStyle.kt source (lines 1115–1149)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1115-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1150
      title: androidx.compose.ui.text TextStyle.kt source (lines 1150–1184)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1150-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1185
      title: androidx.compose.ui.text TextStyle.kt source (lines 1185–1219)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1185-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1220
      title: androidx.compose.ui.text TextStyle.kt source (lines 1220–1254)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1220-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1255
      title: androidx.compose.ui.text TextStyle.kt source (lines 1255–1289)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1255-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1290
      title: androidx.compose.ui.text TextStyle.kt source (lines 1290–1324)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1290-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1325
      title: androidx.compose.ui.text TextStyle.kt source (lines 1325–1359)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1325-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1360
      title: androidx.compose.ui.text TextStyle.kt source (lines 1360–1394)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1360-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1395
      title: androidx.compose.ui.text TextStyle.kt source (lines 1395–1429)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1395-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-141
      title: androidx.compose.ui.text TextStyle.kt source (lines 141–175)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-141-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1430
      title: androidx.compose.ui.text TextStyle.kt source (lines 1430–1464)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1430-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1465
      title: androidx.compose.ui.text TextStyle.kt source (lines 1465–1499)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1465-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1500
      title: androidx.compose.ui.text TextStyle.kt source (lines 1500–1534)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1500-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1535
      title: androidx.compose.ui.text TextStyle.kt source (lines 1535–1569)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1535-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1570
      title: androidx.compose.ui.text TextStyle.kt source (lines 1570–1604)
      aliases:
        - androidx.compose.ui.text.TextStyle
        - androidx.compose.ui.text.lerp
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1570-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1605
      title: androidx.compose.ui.text TextStyle.kt source (lines 1605–1639)
      aliases:
        - androidx.compose.ui.text.TextStyle
        - androidx.compose.ui.text.resolveDefaults
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1605-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1640
      title: androidx.compose.ui.text TextStyle.kt source (lines 1640–1674)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1640-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1675
      title: androidx.compose.ui.text TextStyle.kt source (lines 1675–1709)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1675-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-1710
      title: androidx.compose.ui.text TextStyle.kt source (lines 1710–1727)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-1710-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-176
      title: androidx.compose.ui.text TextStyle.kt source (lines 176–210)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-176-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-211
      title: androidx.compose.ui.text TextStyle.kt source (lines 211–239)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-211-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-240
      title: androidx.compose.ui.text TextStyle.kt source (lines 240–274)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-240-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-275
      title: androidx.compose.ui.text TextStyle.kt source (lines 275–309)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-275-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-310
      title: androidx.compose.ui.text TextStyle.kt source (lines 310–344)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-310-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-345
      title: androidx.compose.ui.text TextStyle.kt source (lines 345–379)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-345-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-36
      title: androidx.compose.ui.text TextStyle.kt source (lines 36–70)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-36-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-380
      title: androidx.compose.ui.text TextStyle.kt source (lines 380–414)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-380-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-415
      title: androidx.compose.ui.text TextStyle.kt source (lines 415–449)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-415-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-450
      title: androidx.compose.ui.text TextStyle.kt source (lines 450–484)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-450-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-485
      title: androidx.compose.ui.text TextStyle.kt source (lines 485–519)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-485-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-520
      title: androidx.compose.ui.text TextStyle.kt source (lines 520–554)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-520-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-555
      title: androidx.compose.ui.text TextStyle.kt source (lines 555–589)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-555-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-590
      title: androidx.compose.ui.text TextStyle.kt source (lines 590–624)
      aliases: []
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-590-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-625
      title: androidx.compose.ui.text TextStyle.kt source (lines 625–659)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-625-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-660
      title: androidx.compose.ui.text TextStyle.kt source (lines 660–694)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-660-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-695
      title: androidx.compose.ui.text TextStyle.kt source (lines 695–729)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-695-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-71
      title: androidx.compose.ui.text TextStyle.kt source (lines 71–105)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-71-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-730
      title: androidx.compose.ui.text TextStyle.kt source (lines 730–764)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-730-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-765
      title: androidx.compose.ui.text TextStyle.kt source (lines 765–799)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-765-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-800
      title: androidx.compose.ui.text TextStyle.kt source (lines 800–834)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-800-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-835
      title: androidx.compose.ui.text TextStyle.kt source (lines 835–869)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-835-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-870
      title: androidx.compose.ui.text TextStyle.kt source (lines 870–904)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-870-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-905
      title: androidx.compose.ui.text TextStyle.kt source (lines 905–939)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-905-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-940
      title: androidx.compose.ui.text TextStyle.kt source (lines 940–974)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-940-source
      relatedIds: []
    - id: live-androidx-ui-ui-text-ui-text-textstyle-lines-975
      title: androidx.compose.ui.text TextStyle.kt source (lines 975–1009)
      aliases:
        - androidx.compose.ui.text.TextStyle
      requires:
        - artifact: androidx.compose.ui:ui-text
          version: null
      sourceIds:
        - live-androidx-ui-ui-text-ui-text-textstyle-lines-975-source
      relatedIds: []
---

# androidx.compose.ui.text TextStyle.kt source

Public source: https://android.googlesource.com/platform/frameworks/support/+/androidx-main/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt

## androidx.compose.ui.text TextStyle.kt source (lines 1–35)

/*
 * Copyright 2019 The Android Open Source Project
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at
 *
 *      http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

package androidx.compose.ui.text

import androidx.compose.runtime.Immutable
import androidx.compose.runtime.Stable
import androidx.compose.ui.graphics.Brush
import androidx.compose.ui.graphics.Color
import androidx.compose.ui.graphics.Shadow
import androidx.compose.ui.graphics.drawscope.DrawStyle
import androidx.compose.ui.text.font.FontFamily
import androidx.compose.ui.text.font.FontStyle
import androidx.compose.ui.text.font.FontSynthesis
import androidx.compose.ui.text.font.FontWeight
import androidx.compose.ui.text.intl.LocaleList
import androidx.compose.ui.text.style.BaselineShift
import androidx.compose.ui.text.style.Hyphens
import androidx.compose.ui.text.style.LineBreak
import androidx.compose.ui.text.style.LineHeightStyle
import androidx.compose.ui.text.style.TextAlign
import androidx.compose.ui.text.style.TextDecoration

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1-source](https://android.googlesource.com/platform/frameworks/support/+/07f09ade563fe07a62dd26797ba27a2f6ff5571a/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1010–1044)


    @Deprecated(
        "TextStyle copy constructors that do not take new stable parameters " +
            "like LineBreak, Hyphens, and TextMotion are deprecated. Please use the new stable " +
            "copy constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        color: Color = this.spanStyle.color,
        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,
        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,
        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        textAlign: TextAlign? = this.paragraphStyle.textAlign,
        textDirection: TextDirection? = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
        platformStyle: PlatformTextStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
        lineBreak: LineBreak? = this.paragraphStyle.lineBreak,
        hyphens: Hyphens? = this.paragraphStyle.hyphens,
    ): TextStyle {
        return TextStyle(
            spanStyle =
                // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                this.spanStyle.copy(

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1010-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1045–1079)

                    color = color,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,
                    fontFeatureSettings = fontFeatureSettings,
                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,
                    textDecoration = textDecoration,
                    shadow = shadow,
                    platformStyle = platformStyle?.spanStyle,
                    drawStyle = this.drawStyle,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign ?: TextAlign.Unspecified,
                    textDirection = textDirection ?: TextDirection.Unspecified,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = platformStyle?.paragraphStyle,
                    lineHeightStyle = lineHeightStyle,
                    lineBreak = lineBreak ?: LineBreak.Unspecified,
                    hyphens = hyphens ?: Hyphens.Unspecified,
                    textMotion = this.textMotion,
                ),
            platformStyle = platformStyle,
        )
    }

    @Deprecated(
        "copy constructors that take nullable TextAlign, " +

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1045-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 106–140)

        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
    ) : this(
        createSpanStyle(
            color = color,
            fontSize = fontSize,
            fontWeight = fontWeight,
            fontStyle = fontStyle,
            fontSynthesis = fontSynthesis,
            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,
            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = null,
            drawStyle = null,
        ),
        createParagraphStyle(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = null,
            lineHeightStyle = null,
            lineBreak = LineBreak.Unspecified,
            hyphens = Hyphens.Unspecified,
            textMotion = null,
        ),
        platformStyle = null,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-106-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1080–1114)

            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +
            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        color: Color = this.spanStyle.color,
        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,
        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,
        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        drawStyle: DrawStyle? = this.spanStyle.drawStyle,
        textAlign: TextAlign? = this.paragraphStyle.textAlign,
        textDirection: TextDirection? = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
        platformStyle: PlatformTextStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
        lineBreak: LineBreak? = this.paragraphStyle.lineBreak,
        hyphens: Hyphens? = this.paragraphStyle.hyphens,
        textMotion: TextMotion? = this.paragraphStyle.textMotion,
    ): TextStyle {
        return TextStyle(
            spanStyle =
                // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                this.spanStyle.copy(

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1080-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1115–1149)

                    color = color,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,
                    fontFeatureSettings = fontFeatureSettings,
                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,
                    textDecoration = textDecoration,
                    shadow = shadow,
                    platformStyle = platformStyle?.spanStyle,
                    drawStyle = drawStyle,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign ?: TextAlign.Unspecified,
                    textDirection = textDirection ?: TextDirection.Unspecified,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = platformStyle?.paragraphStyle,
                    lineHeightStyle = lineHeightStyle,
                    lineBreak = lineBreak ?: LineBreak.Unspecified,
                    hyphens = hyphens ?: Hyphens.Unspecified,
                    textMotion = textMotion,
                ),
            platformStyle = platformStyle,
        )
    }

    public fun copy(
        color: Color = this.spanStyle.color,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1115-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1150–1184)

        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,
        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,
        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        drawStyle: DrawStyle? = this.spanStyle.drawStyle,
        textAlign: TextAlign = this.paragraphStyle.textAlign,
        textDirection: TextDirection = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
        platformStyle: PlatformTextStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
        lineBreak: LineBreak = this.paragraphStyle.lineBreak,
        hyphens: Hyphens = this.paragraphStyle.hyphens,
        textMotion: TextMotion? = this.paragraphStyle.textMotion,
    ): TextStyle {
        return TextStyle(
            spanStyle =
                // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                this.spanStyle.copy(
                    color = color,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,
                    fontFeatureSettings = fontFeatureSettings,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1150-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1185–1219)

                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,
                    textDecoration = textDecoration,
                    shadow = shadow,
                    platformStyle = platformStyle?.spanStyle,
                    drawStyle = drawStyle,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign,
                    textDirection = textDirection,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = platformStyle?.paragraphStyle,
                    lineHeightStyle = lineHeightStyle,
                    lineBreak = lineBreak,
                    hyphens = hyphens,
                    textMotion = textMotion,
                ),
            platformStyle = platformStyle,
        )
    }

    @Deprecated(
        "copy constructors that take nullable TextAlign, " +
            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +
            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        brush: Brush?,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1185-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1220–1254)

        alpha: Float = this.spanStyle.alpha,
        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,
        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,
        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        drawStyle: DrawStyle? = this.spanStyle.drawStyle,
        textAlign: TextAlign? = this.paragraphStyle.textAlign,
        textDirection: TextDirection? = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
        platformStyle: PlatformTextStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
        lineBreak: LineBreak? = this.paragraphStyle.lineBreak,
        hyphens: Hyphens? = this.paragraphStyle.hyphens,
        textMotion: TextMotion? = this.paragraphStyle.textMotion,
    ): TextStyle {
        return TextStyle(
            spanStyle =
                createSpanStyle(
                    brush = brush,
                    alpha = alpha,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1220-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1255–1289)

                    fontFeatureSettings = fontFeatureSettings,
                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,
                    textDecoration = textDecoration,
                    shadow = shadow,
                    platformStyle = platformStyle?.spanStyle,
                    drawStyle = drawStyle,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign ?: TextAlign.Unspecified,
                    textDirection = textDirection ?: TextDirection.Unspecified,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = platformStyle?.paragraphStyle,
                    lineHeightStyle = lineHeightStyle,
                    lineBreak = lineBreak ?: LineBreak.Unspecified,
                    hyphens = hyphens ?: Hyphens.Unspecified,
                    textMotion = textMotion,
                ),
            platformStyle = platformStyle,
        )
    }

    public fun copy(
        brush: Brush?,
        alpha: Float = this.spanStyle.alpha,
        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1255-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1290–1324)

        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,
        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        drawStyle: DrawStyle? = this.spanStyle.drawStyle,
        textAlign: TextAlign = this.paragraphStyle.textAlign,
        textDirection: TextDirection = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
        platformStyle: PlatformTextStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
        lineBreak: LineBreak = this.paragraphStyle.lineBreak,
        hyphens: Hyphens = this.paragraphStyle.hyphens,
        textMotion: TextMotion? = this.paragraphStyle.textMotion,
    ): TextStyle {
        return TextStyle(
            spanStyle =
                createSpanStyle(
                    brush = brush,
                    alpha = alpha,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,
                    fontFeatureSettings = fontFeatureSettings,
                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1290-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1325–1359)

                    textDecoration = textDecoration,
                    shadow = shadow,
                    platformStyle = platformStyle?.spanStyle,
                    drawStyle = drawStyle,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign,
                    textDirection = textDirection,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = platformStyle?.paragraphStyle,
                    lineHeightStyle = lineHeightStyle,
                    lineBreak = lineBreak,
                    hyphens = hyphens,
                    textMotion = textMotion,
                ),
            platformStyle = platformStyle,
        )
    }

    /** The brush to use when drawing text. If not null, overrides [color]. */
    public val brush: Brush?
        get() = this.spanStyle.brush

    /** The text color. */
    public val color: Color
        get() = this.spanStyle.color

    /**
     * Opacity of text. This value is either provided along side Brush, or via alpha channel in
     * color.
     */
    public val alpha: Float
        get() = this.spanStyle.alpha

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1325-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1360–1394)


    /**
     * The size of glyphs to use when painting the text. This may be [TextUnit.Unspecified] for
     * inheriting from another [TextStyle].
     */
    public val fontSize: TextUnit
        get() = this.spanStyle.fontSize

    /** The typeface thickness to use when painting the text (e.g., bold). */
    public val fontWeight: FontWeight?
        get() = this.spanStyle.fontWeight

    /** The typeface variant to use when drawing the letters (e.g., italic). */
    public val fontStyle: FontStyle?
        get() = this.spanStyle.fontStyle

    /**
     * Whether to synthesize font weight and/or style when the requested weight or style cannot be
     * found in the provided font family.
     */
    public val fontSynthesis: FontSynthesis?
        get() = this.spanStyle.fontSynthesis

    /** The font family to be used when rendering the text. */
    public val fontFamily: FontFamily?
        get() = this.spanStyle.fontFamily

    /**
     * The advanced typography settings provided by font. The format is the same as the CSS
     * font-feature-settings attribute:
     * https://www.w3.org/TR/css-fonts-3/#font-feature-settings-prop
     */
    public val fontFeatureSettings: String?
        get() = this.spanStyle.fontFeatureSettings


Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1360-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1395–1429)

    /** The amount of space to add between each letter. */
    public val letterSpacing: TextUnit
        get() = this.spanStyle.letterSpacing

    /** The amount by which the text is shifted up from the current baseline. */
    public val baselineShift: BaselineShift?
        get() = this.spanStyle.baselineShift

    /** The geometric transformation applied the text. */
    public val textGeometricTransform: TextGeometricTransform?
        get() = this.spanStyle.textGeometricTransform

    /** The locale list used to select region-specific glyphs. */
    public val localeList: LocaleList?
        get() = this.spanStyle.localeList

    /** The background color for the text. */
    public val background: Color
        get() = this.spanStyle.background

    /** The decorations to paint on the text (e.g., an underline). */
    public val textDecoration: TextDecoration?
        get() = this.spanStyle.textDecoration

    /** The shadow effect applied on the text. */
    public val shadow: Shadow?
        get() = this.spanStyle.shadow

    /** Drawing style of text, whether fill in the text while drawing or stroke around the edges. */
    public val drawStyle: DrawStyle?
        get() = this.spanStyle.drawStyle

    /** The alignment of the text within the lines of the paragraph. */
    public val textAlign: TextAlign
        get() = this.paragraphStyle.textAlign

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1395-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 141–175)

    )

    @Deprecated(
        "TextStyle constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformTextStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
    ) : this(
        createSpanStyle(
            color = color,
            fontSize = fontSize,
            fontWeight = fontWeight,
            fontStyle = fontStyle,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-141-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1430–1464)


    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getTextAlign-buA522U") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_textAlign: TextAlign?
        get() = this.textAlign

    /**
     * The algorithm to be used to resolve the final text and paragraph direction: Left To Right or
     * Right To Left. If no value is provided the system will use the [LayoutDirection] as the
     * primary signal.
     */
    public val textDirection: TextDirection
        get() = this.paragraphStyle.textDirection

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getTextDirection-mmuk1to") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_textDirection: TextDirection?
        get() = this.textDirection

    /** Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM. */
    public val lineHeight: TextUnit
        get() = this.paragraphStyle.lineHeight

    /** The indentation of the paragraph. */
    public val textIndent: TextIndent?
        get() = this.paragraphStyle.textIndent

    /**
     * The configuration for line height such as vertical alignment of the line, whether to apply
     * additional space as a result of line height to top of first line top and bottom of last line.
     *
     * The configuration is applied only when a [lineHeight] is defined.
     *

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1430-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1465–1499)

     * When null, [LineHeightStyle.Default] is used.
     */
    public val lineHeightStyle: LineHeightStyle?
        get() = this.paragraphStyle.lineHeightStyle

    /** The hyphens configuration of the paragraph. */
    public val hyphens: Hyphens
        get() = this.paragraphStyle.hyphens

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getHyphens-EaSxIns") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_hyphens: Hyphens?
        get() = this.hyphens

    /** The line breaking configuration of the paragraph. */
    public val lineBreak: LineBreak
        get() = this.paragraphStyle.lineBreak

    @Deprecated("Kept for backwards compatibility.", level = DeprecationLevel.WARNING)
    @get:JvmName("getLineBreak-LgCVezo") // b/320819734
    @Suppress("unused", "RedundantNullableReturnType", "PropertyName")
    public val deprecated_boxing_lineBreak: LineBreak?
        get() = this.lineBreak

    /** Text character placement configuration, whether to optimize for animated or static text. */
    public val textMotion: TextMotion?
        get() = this.paragraphStyle.textMotion

    override fun equals(other: Any?): Boolean {
        if (this === other) return true
        if (other !is TextStyle) return false

        if (spanStyle != other.spanStyle) return false
        if (paragraphStyle != other.paragraphStyle) return false

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1465-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1500–1534)


        return true
    }

    /**
     * Returns true if text layout affecting attributes between this [TextStyle] and other are the
     * same.
     *
     * The attributes that do not require a layout change are color, [textDecoration] and shadow.
     *
     * Majority of attributes change text layout, and examples are line height, font properties,
     * font size, locale etc.
     *
     * This function can be used to identify if a new text layout is required for a given
     * [TextStyle].
     *
     * @param other The [TextStyle] to compare to.
     */
    public fun hasSameLayoutAffectingAttributes(other: TextStyle): Boolean {
        return (this === other) ||
            (paragraphStyle == other.paragraphStyle &&
                spanStyle.hasSameLayoutAffectingAttributes(other.spanStyle))
    }

    public fun hasSameDrawAffectingAttributes(other: TextStyle): Boolean {
        return (this === other) || (spanStyle.hasSameNonLayoutAttributes(other.spanStyle))
    }

    override fun hashCode(): Int {
        var result = spanStyle.hashCode()
        result = 31 * result + paragraphStyle.hashCode()
        // platformStyle is strictly derived from spanStyle.platformStyle and
        // paragraphStyle.platformStyle, which are already folded into their packed hashes.
        return result
    }

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1500-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1535–1569)


    internal fun hashCodeLayoutAffectingAttributes(): Int {
        var result = spanStyle.hashCodeLayoutAffectingAttributes()
        result = 31 * result + paragraphStyle.hashCode()
        // platformStyle is strictly a function of (spanStyle.platformStyle,
        // paragraphStyle.platformStyle), which are already hashed via
        // SpanStyle.LAYOUT_BITS (HAS_PLATFORM_STYLE) and ParagraphStyle.bits (PLATFORM_STYLE_MASK).
        // Any future PlatformTextStyle-only field added to TextStyle must also update
        // hasSameLayoutAffectingAttributes and hashCodeLayoutAffectingAttributes.
        return result
    }

    override fun toString(): String {
        return "TextStyle(" +
            "color=$color, " +
            "brush=$brush, " +
            "alpha=$alpha, " +
            "fontSize=$fontSize, " +
            "fontWeight=$fontWeight, " +
            "fontStyle=$fontStyle, " +
            "fontSynthesis=$fontSynthesis, " +
            "fontFamily=$fontFamily, " +
            "fontFeatureSettings=$fontFeatureSettings, " +
            "letterSpacing=$letterSpacing, " +
            "baselineShift=$baselineShift, " +
            "textGeometricTransform=$textGeometricTransform, " +
            "localeList=$localeList, " +
            "background=$background, " +
            "textDecoration=$textDecoration, " +
            "shadow=$shadow, " +
            "drawStyle=$drawStyle, " +
            "textAlign=$textAlign, " +
            "textDirection=$textDirection, " +
            "lineHeight=$lineHeight, " +
            "textIndent=$textIndent, " +

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1535-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1570–1604)

            "platformStyle=$platformStyle, " +
            "lineHeightStyle=$lineHeightStyle, " +
            "lineBreak=$lineBreak, " +
            "hyphens=$hyphens, " +
            "textMotion=$textMotion" +
            ")"
    }

    public companion object {
        /** Constant for default text style. */
        @Stable public val Default: TextStyle = TextStyle()
    }
}

/**
 * Interpolate between two text styles.
 *
 * This will not work well if the styles don't set the same fields.
 *
 * The [fraction] argument represents position on the timeline, with 0.0 meaning that the
 * interpolation has not started, returning [start] (or something equivalent to [start]), 1.0
 * meaning that the interpolation has finished, returning [stop] (or something equivalent to
 * [stop]), and values in between meaning that the interpolation is at the relevant point on the
 * timeline between [start] and [stop]. The interpolation can be extrapolated beyond 0.0 and 1.0, so
 * negative values and values greater than 1.0 are valid.
 */
public fun lerp(start: TextStyle, stop: TextStyle, fraction: Float): TextStyle {
    val lerpedSpan = lerp(start.toSpanStyle(), stop.toSpanStyle(), fraction)
    val lerpedPara = lerp(start.toParagraphStyle(), stop.toParagraphStyle(), fraction)
    return TextStyle(
        spanStyle = lerpedSpan,
        paragraphStyle = lerpedPara,
        platformStyle =
            selectOrCreatePlatformStyle(
                spanStyle = lerpedSpan,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1570-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1605–1639)

                paragraphStyle = lerpedPara,
                primaryCandidate = if (fraction < 0.5f) start.platformStyle else stop.platformStyle,
                secondaryCandidate =
                    if (fraction < 0.5f) stop.platformStyle else start.platformStyle,
            ),
    )
}

private object ResolvedDefaultTextStyles {
    @JvmField
    val Ltr =
        TextStyle(
            BoxedStyleValues.ResolvedDefaultSpanStyle,
            BoxedStyleValues.ResolvedDefaultParagraphStyleLtr,
        )

    @JvmField
    val Rtl =
        TextStyle(
            BoxedStyleValues.ResolvedDefaultSpanStyle,
            BoxedStyleValues.ResolvedDefaultParagraphStyleRtl,
        )
}

/**
 * Fills missing values in [TextStyle] with default values and resolve [TextDirection].
 *
 * This function will fill all null or [TextUnit.Unspecified] field with actual values.
 *
 * @param style a text style to be resolved
 * @param direction a layout direction to be used for resolving text layout direction algorithm
 * @return resolved text style.
 */
public fun resolveDefaults(style: TextStyle, direction: LayoutDirection): TextStyle {
    if (style === TextStyle.Default) {

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1605-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1640–1674)

        return if (direction == LayoutDirection.Ltr) {
            ResolvedDefaultTextStyles.Ltr
        } else {
            ResolvedDefaultTextStyles.Rtl
        }
    }
    val resolvedSpan = resolveSpanStyleDefaults(style.spanStyle)
    val resolvedPara = resolveParagraphStyleDefaults(style.paragraphStyle, direction)
    if (resolvedSpan === style.spanStyle && resolvedPara === style.paragraphStyle) {
        return style
    }
    if (resolvedSpan === BoxedStyleValues.ResolvedDefaultSpanStyle && style.platformStyle == null) {
        if (
            direction == LayoutDirection.Ltr &&
                resolvedPara === BoxedStyleValues.ResolvedDefaultParagraphStyleLtr
        ) {
            return ResolvedDefaultTextStyles.Ltr
        }
        if (
            direction == LayoutDirection.Rtl &&
                resolvedPara === BoxedStyleValues.ResolvedDefaultParagraphStyleRtl
        ) {
            return ResolvedDefaultTextStyles.Rtl
        }
    }
    return TextStyle(
        spanStyle = resolvedSpan,
        paragraphStyle = resolvedPara,
        platformStyle = style.platformStyle,
    )
}

/** If [textDirection] is null returns a [TextDirection] based on [layoutDirection]. */
internal fun resolveTextDirection(
    layoutDirection: LayoutDirection,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1640-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1675–1709)

    textDirection: TextDirection,
): TextDirection {
    // Each arm uses an inner if-else (single reference compare against LayoutDirection.Ltr) rather
    // than compound `when` conditions, which would emit extra branch targets and repeated loads.
    return when (textDirection) {
        TextDirection.Content ->
            if (layoutDirection == LayoutDirection.Ltr) {
                TextDirection.ContentOrLtr
            } else {
                TextDirection.ContentOrRtl
            }
        TextDirection.Unspecified ->
            if (layoutDirection == LayoutDirection.Ltr) {
                TextDirection.Ltr
            } else {
                TextDirection.Rtl
            }
        else -> textDirection
    }
}

private fun selectOrCreatePlatformStyle(
    spanStyle: SpanStyle,
    paragraphStyle: ParagraphStyle,
    primaryCandidate: PlatformTextStyle?,
    secondaryCandidate: PlatformTextStyle?,
): PlatformTextStyle? {
    if (primaryCandidate == null && secondaryCandidate == null) return null
    val spanPlatform = spanStyle.platformStyle
    val paraPlatform = paragraphStyle.platformStyle
    if (spanPlatform == null && paraPlatform == null) return null
    return when {
        primaryCandidate != null &&
            spanPlatform == primaryCandidate.spanStyle &&
            paraPlatform == primaryCandidate.paragraphStyle -> primaryCandidate

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1675-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 1710–1727)

        secondaryCandidate != null &&
            spanPlatform == secondaryCandidate.spanStyle &&
            paraPlatform == secondaryCandidate.paragraphStyle -> secondaryCandidate
        else -> createPlatformTextStyleInternal(spanPlatform, paraPlatform)
    }
}

private fun createPlatformTextStyleInternal(
    platformSpanStyle: PlatformSpanStyle?,
    platformParagraphStyle: PlatformParagraphStyle?,
): PlatformTextStyle? {
    return if (platformSpanStyle == null && platformParagraphStyle == null) {
        null
    } else {
        createPlatformTextStyle(platformSpanStyle, platformParagraphStyle)
    }
}


Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-1710-source](https://android.googlesource.com/platform/frameworks/support/+/0966d8638100b9da34418c066c9e4d82ac92d291/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 176–210)

            fontSynthesis = fontSynthesis,
            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,
            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = platformStyle?.spanStyle,
            drawStyle = null,
        ),
        createParagraphStyle(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle?.paragraphStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = LineBreak.Unspecified,
            hyphens = Hyphens.Unspecified,
            textMotion = null,
        ),
        platformStyle = platformStyle,
    )

    /**
     * Styling configuration for a `Text`.
     *
     * @sample androidx.compose.ui.text.samples.TextStyleSample
     * @param color The text color.
     * @param fontSize The size of glyphs to use when painting the text. This may be
     *   [TextUnit.Unspecified] for inheriting from another [TextStyle].
     * @param fontWeight The typeface thickness to use when painting the text (e.g., bold).

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-176-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 211–239)

     * @param fontStyle The typeface variant to use when drawing the letters (e.g., italic).
     * @param fontSynthesis Whether to synthesize font weight and/or style when the requested weight
     *   or style cannot be found in the provided font family.
     * @param fontFamily The font family to be used when rendering the text.
     * @param fontFeatureSettings The advanced typography settings provided by font. The format is
     *   the same as the CSS font-feature-settings attribute:
     *   https://www.w3.org/TR/css-fonts-3/#font-feature-settings-prop
     * @param letterSpacing The amount of space to add between each letter.
     * @param baselineShift The amount by which the text is shifted up from the current baseline.
     * @param textGeometricTransform The geometric transformation applied the text.
     * @param localeList The locale list used to select region-specific glyphs.
     * @param background The background color for the text.
     * @param textDecoration The decorations to paint on the text (e.g., an underline).
     * @param shadow The shadow effect applied on the text.
     * @param textAlign The alignment of the text within the lines of the paragraph.
     * @param textDirection The algorithm to be used to resolve the final text and paragraph
     *   direction: Left To Right or Right To Left. If no value is provided the system will use the
     *   [LayoutDirection] as the primary signal.
     * @param lineHeight Line height for the [Paragraph] in [TextUnit] unit, e.g. SP or EM.
     * @param textIndent The indentation of the paragraph.
     * @param platformStyle Platform specific [TextStyle] parameters.
     * @param lineHeightStyle the configuration for line height such as vertical alignment of the
     *   line, whether to apply additional space as a result of line height to top of first line top
     *   and bottom of last line. The configuration is applied only when a [lineHeight] is defined.
     *   When null, [LineHeightStyle.Default] is used.
     * @param lineBreak The line breaking configuration for the text.
     * @param hyphens The configuration of hyphenation.
     */
    @Deprecated(

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-211-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 240–274)

        "TextStyle constructors that do not take new stable parameters " +
            "like TextMotion are deprecated. Please use the new stable " +
            "constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformTextStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak? = null,
        hyphens: Hyphens? = null,
    ) : this(
        createSpanStyle(
            color = color,
            fontSize = fontSize,
            fontWeight = fontWeight,
            fontStyle = fontStyle,
            fontSynthesis = fontSynthesis,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-240-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 275–309)

            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,
            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = platformStyle?.spanStyle,
        ),
        createParagraphStyle(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle?.paragraphStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak ?: LineBreak.Unspecified,
            hyphens = hyphens ?: Hyphens.Unspecified,
        ),
        platformStyle = platformStyle,
    )

    @Deprecated(
        "TextStyle constructors that take nullable TextAlign, " +
            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +
            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-275-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 310–344)

        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        drawStyle: DrawStyle? = null,
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformTextStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak? = null,
        hyphens: Hyphens? = null,
        textMotion: TextMotion? = null,
    ) : this(
        createSpanStyle(
            color = color,
            fontSize = fontSize,
            fontWeight = fontWeight,
            fontStyle = fontStyle,
            fontSynthesis = fontSynthesis,
            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-310-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 345–379)

            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = platformStyle?.spanStyle,
            drawStyle = drawStyle,
        ),
        createParagraphStyle(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle?.paragraphStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak ?: LineBreak.Unspecified,
            hyphens = hyphens ?: Hyphens.Unspecified,
            textMotion = textMotion,
        ),
        platformStyle = platformStyle,
    )

    /**
     * Styling configuration for text.
     *
     * @sample androidx.compose.ui.text.samples.TextStyleSample
     * @param color color to apply to the text
     * @param fontSize glyph size. If [TextUnit.Unspecified], inherits size from parent or default
     *   style.
     * @param fontWeight typeface thickness (e.g., bold)
     * @param fontStyle typeface variant (e.g., italic)
     * @param fontSynthesis font synthesis rules to fallback to bold/italic if the requested style
     *   is missing in [fontFamily]
     * @param fontFamily font family for rendering
     * @param fontFeatureSettings advanced font features in CSS format (e.g., "smcp" for small caps)
     * @param letterSpacing amount of space (in SP or EM) to add between letters. If
     *   [TextUnit.Unspecified], inherits from parent.
     * @param baselineShift vertical shift amount from the baseline (e.g., for superscript or

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-345-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 36–70)

import androidx.compose.ui.text.style.TextDirection
import androidx.compose.ui.text.style.TextGeometricTransform
import androidx.compose.ui.text.style.TextIndent
import androidx.compose.ui.text.style.TextMotion
import androidx.compose.ui.unit.LayoutDirection
import androidx.compose.ui.unit.TextUnit
import kotlin.jvm.JvmField
import kotlin.jvm.JvmName

/**
 * Styling configuration for text.
 *
 * @sample androidx.compose.ui.text.samples.TextStyleSample
 * @sample androidx.compose.ui.text.samples.TextStyleBrushSample
 * @param platformStyle platform specific [TextStyle] parameters
 * @see AnnotatedString
 * @see SpanStyle
 * @see ParagraphStyle
 */
// Maintainer note: When adding a new constructor or copy parameter, make sure to add a test case to
// TextStyleInvalidationTest to ensure the correct phase(s) get invalidated.
@Immutable
public class TextStyle
internal constructor(
    internal val spanStyle: SpanStyle,
    internal val paragraphStyle: ParagraphStyle,
    platformStyle: PlatformTextStyle? = null,
) {
    public val platformStyle: PlatformTextStyle? =
        if (
            platformStyle != null &&
                platformStyle.spanStyle == null &&
                platformStyle.paragraphStyle == null
        ) {
            null

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-36-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 380–414)

     *   subscript)
     * @param textGeometricTransform geometric transformation to apply
     * @param localeList locale list for region-specific glyphs
     * @param background color of background rectangle covering entire line height from start to end
     * @param textDecoration decorations (e.g., underline)
     * @param shadow shadow effect
     * @param drawStyle drawing style (fill or stroke)
     * @param textAlign alignment of the text within the lines of the paragraph.
     * @param textDirection [TextDirection] direction resolution algorithm, defaults to
     *   [LayoutDirection] signal
     * @param lineHeight line height
     * @param textIndent paragraph indentation
     * @param platformStyle platform-specific parameters
     * @param lineHeightStyle line height distribution configuration
     * @param lineBreak line breaking rules
     * @param hyphens hyphenation configuration.
     * @param textMotion [TextMotion] character placement optimization
     */
    public constructor(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        drawStyle: DrawStyle? = null,
        textAlign: TextAlign = TextAlign.Unspecified,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-380-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 415–449)

        textDirection: TextDirection = TextDirection.Unspecified,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformTextStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak = LineBreak.Unspecified,
        hyphens: Hyphens = Hyphens.Unspecified,
        textMotion: TextMotion? = null,
    ) : this(
        createSpanStyle(
            color = color,
            fontSize = fontSize,
            fontWeight = fontWeight,
            fontStyle = fontStyle,
            fontSynthesis = fontSynthesis,
            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,
            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = platformStyle?.spanStyle,
            drawStyle = drawStyle,
        ),
        createParagraphStyle(
            textAlign = textAlign,
            textDirection = textDirection,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle?.paragraphStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-415-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 450–484)

            hyphens = hyphens,
            textMotion = textMotion,
        ),
        platformStyle = platformStyle,
    )

    /**
     * Styling configuration for text.
     *
     * @sample androidx.compose.ui.text.samples.TextStyleBrushSample
     * @param brush [Brush] for painting text, null for unspecified
     * @param alpha opacity applied to [brush] (0.0 to 1.0)
     * @param fontSize glyph size. If [TextUnit.Unspecified], inherits size from parent or default
     *   style.
     * @param fontWeight typeface thickness (e.g., bold)
     * @param fontStyle typeface variant (e.g., italic)
     * @param fontSynthesis font synthesis rules to fallback to bold/italic if the requested style
     *   is missing in [fontFamily]
     * @param fontFamily font family for rendering
     * @param fontFeatureSettings advanced font features in CSS format (e.g., "smcp" for small caps)
     * @param letterSpacing amount of space (in SP or EM) to add between letters. If
     *   [TextUnit.Unspecified], inherits from parent.
     * @param baselineShift vertical shift amount from the baseline (e.g., for superscript or
     *   subscript)
     * @param textGeometricTransform geometric transformation to apply
     * @param localeList locale list for region-specific glyphs
     * @param background color of background rectangle covering entire line height from start to end
     * @param textDecoration decorations (e.g., underline)
     * @param shadow shadow effect
     * @param drawStyle drawing style (fill or stroke)
     * @param textAlign alignment of the text within the lines of the paragraph.
     * @param textDirection [TextDirection] direction resolution algorithm, defaults to
     *   [LayoutDirection] signal
     * @param lineHeight line height
     * @param textIndent paragraph indentation

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-450-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 485–519)

     * @param platformStyle platform-specific parameters
     * @param lineHeightStyle line height distribution configuration
     * @param lineBreak line breaking rules
     * @param hyphens hyphenation configuration.
     * @param textMotion [TextMotion] character placement optimization
     */
    public constructor(
        brush: Brush?,
        alpha: Float = Float.NaN,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        drawStyle: DrawStyle? = null,
        textAlign: TextAlign = TextAlign.Unspecified,
        textDirection: TextDirection = TextDirection.Unspecified,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformTextStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak = LineBreak.Unspecified,
        hyphens: Hyphens = Hyphens.Unspecified,
        textMotion: TextMotion? = null,
    ) : this(
        createSpanStyle(
            brush = brush,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-485-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 520–554)

            alpha = alpha,
            fontSize = fontSize,
            fontWeight = fontWeight,
            fontStyle = fontStyle,
            fontSynthesis = fontSynthesis,
            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,
            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = platformStyle?.spanStyle,
            drawStyle = drawStyle,
        ),
        createParagraphStyle(
            textAlign = textAlign,
            textDirection = textDirection,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle?.paragraphStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak,
            hyphens = hyphens,
            textMotion = textMotion,
        ),
        platformStyle = platformStyle,
    )

    @Deprecated(
        "TextStyle constructors that take nullable TextAlign, " +
            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-520-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 555–589)

            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        brush: Brush?,
        alpha: Float = Float.NaN,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        drawStyle: DrawStyle? = null,
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        platformStyle: PlatformTextStyle? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak? = null,
        hyphens: Hyphens? = null,
        textMotion: TextMotion? = null,
    ) : this(
        createSpanStyle(
            brush = brush,
            alpha = alpha,
            fontSize = fontSize,
            fontWeight = fontWeight,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-555-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 590–624)

            fontStyle = fontStyle,
            fontSynthesis = fontSynthesis,
            fontFamily = fontFamily,
            fontFeatureSettings = fontFeatureSettings,
            letterSpacing = letterSpacing,
            baselineShift = baselineShift,
            textGeometricTransform = textGeometricTransform,
            localeList = localeList,
            background = background,
            textDecoration = textDecoration,
            shadow = shadow,
            platformStyle = platformStyle?.spanStyle,
            drawStyle = drawStyle,
        ),
        createParagraphStyle(
            textAlign = textAlign ?: TextAlign.Unspecified,
            textDirection = textDirection ?: TextDirection.Unspecified,
            lineHeight = lineHeight,
            textIndent = textIndent,
            platformStyle = platformStyle?.paragraphStyle,
            lineHeightStyle = lineHeightStyle,
            lineBreak = lineBreak ?: LineBreak.Unspecified,
            hyphens = hyphens ?: Hyphens.Unspecified,
            textMotion = textMotion,
        ),
        platformStyle = platformStyle,
    )

    @Stable public fun toSpanStyle(): SpanStyle = spanStyle

    @Stable public fun toParagraphStyle(): ParagraphStyle = paragraphStyle

    /**
     * Merges this style with [other].
     *

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-590-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 625–659)

     * Properties of [other] take precedence when they are not unspecified (e.g.
     * [Color.Unspecified]). Returns this if [other] is null or [TextStyle.Default].
     *
     * @param other style to merge
     */
    @Stable
    public fun merge(other: TextStyle? = null): TextStyle {
        if (other == null || other === Default || other === this) return this
        if (this === Default) return other
        val mergedSpan = spanStyle.merge(other.spanStyle)
        val mergedPara = paragraphStyle.merge(other.paragraphStyle)
        if (mergedSpan === spanStyle && mergedPara === paragraphStyle) return this
        if (mergedSpan === other.spanStyle && mergedPara === other.paragraphStyle) return other
        return TextStyle(
            spanStyle = mergedSpan,
            paragraphStyle = mergedPara,
            platformStyle = mergePlatformStyle(mergedSpan, mergedPara, other.platformStyle),
        )
    }

    private fun mergePlatformStyle(
        mergedSpan: SpanStyle,
        mergedPara: ParagraphStyle,
        otherPlatform: PlatformTextStyle?,
    ): PlatformTextStyle? =
        selectOrCreatePlatformStyle(
            spanStyle = mergedSpan,
            paragraphStyle = mergedPara,
            primaryCandidate = otherPlatform,
            secondaryCandidate = this.platformStyle,
        )

    /**
     * Merges this style with individual styling parameters.
     *

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-625-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 660–694)

     * Similar to [merge] but avoids allocation if parameters are default.
     *
     * Always use this method over the [merge] (taking [TextStyle]) overload when you do not already
     * have a [TextStyle] allocated. Prefer this over [copy] when building a theming system and
     * applying styling information to a specific usage.
     *
     * Example:
     * - `this.color` = [Color.Unspecified], param `color` = [Color.Red] -> result [Color.Red]
     * - `this.color` = [Color.Red], param `color` = [Color.Unspecified] -> result [Color.Red]
     * - `this.color` = [Color.Red], param `color` = [Color.Blue] -> result [Color.Blue]
     *
     * @see merge
     */
    @Stable
    public fun merge(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        drawStyle: DrawStyle? = null,
        textAlign: TextAlign = TextAlign.Unspecified,
        textDirection: TextDirection = TextDirection.Unspecified,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        lineHeightStyle: LineHeightStyle? = null,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-660-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 695–729)

        lineBreak: LineBreak = LineBreak.Unspecified,
        hyphens: Hyphens = Hyphens.Unspecified,
        platformStyle: PlatformTextStyle? = null,
        textMotion: TextMotion? = null,
    ): TextStyle {
        val mergedSpanStyle: SpanStyle =
            spanStyle.fastMerge(
                color = color,
                brush = null,
                alpha = Float.NaN,
                fontSize = fontSize,
                fontWeight = fontWeight,
                fontStyle = fontStyle,
                fontSynthesis = fontSynthesis,
                fontFamily = fontFamily,
                fontFeatureSettings = fontFeatureSettings,
                letterSpacing = letterSpacing,
                baselineShift = baselineShift,
                textGeometricTransform = textGeometricTransform,
                localeList = localeList,
                background = background,
                textDecoration = textDecoration,
                shadow = shadow,
                platformStyle = platformStyle?.spanStyle,
                drawStyle = drawStyle,
            )
        val mergedParagraphStyle: ParagraphStyle =
            paragraphStyle.fastMerge(
                textAlign = textAlign,
                textDirection = textDirection,
                lineHeight = lineHeight,
                textIndent = textIndent,
                platformStyle = platformStyle?.paragraphStyle,
                lineHeightStyle = lineHeightStyle,
                lineBreak = lineBreak,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-695-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 71–105)

        } else {
            platformStyle
        }

    internal constructor(
        spanStyle: SpanStyle,
        paragraphStyle: ParagraphStyle,
    ) : this(
        spanStyle = spanStyle,
        paragraphStyle = paragraphStyle,
        platformStyle =
            createPlatformTextStyleInternal(spanStyle.platformStyle, paragraphStyle.platformStyle),
    )

    @Deprecated(
        "TextStyle constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public constructor(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,
        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-71-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 730–764)

                hyphens = hyphens,
                textMotion = textMotion,
            )
        if (spanStyle === mergedSpanStyle && paragraphStyle === mergedParagraphStyle) {
            return this
        }
        return TextStyle(
            spanStyle = mergedSpanStyle,
            paragraphStyle = mergedParagraphStyle,
            platformStyle =
                mergePlatformStyle(mergedSpanStyle, mergedParagraphStyle, platformStyle),
        )
    }

    @Deprecated(
        "merge that takes nullable TextAlign, " +
            "TextDirection, LineBreak, and Hyphens are deprecated. Please use a new constructor " +
            "where these parameters are non-nullable. Null value has been replaced by a special " +
            "Unspecified object for performance reason.",
        level = DeprecationLevel.HIDDEN,
    )
    @Stable
    public fun merge(
        color: Color = Color.Unspecified,
        fontSize: TextUnit = TextUnit.Unspecified,
        fontWeight: FontWeight? = null,
        fontStyle: FontStyle? = null,
        fontSynthesis: FontSynthesis? = null,
        fontFamily: FontFamily? = null,
        fontFeatureSettings: String? = null,
        letterSpacing: TextUnit = TextUnit.Unspecified,
        baselineShift: BaselineShift? = null,
        textGeometricTransform: TextGeometricTransform? = null,
        localeList: LocaleList? = null,
        background: Color = Color.Unspecified,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-730-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 765–799)

        textDecoration: TextDecoration? = null,
        shadow: Shadow? = null,
        drawStyle: DrawStyle? = null,
        textAlign: TextAlign? = null,
        textDirection: TextDirection? = null,
        lineHeight: TextUnit = TextUnit.Unspecified,
        textIndent: TextIndent? = null,
        lineHeightStyle: LineHeightStyle? = null,
        lineBreak: LineBreak? = null,
        hyphens: Hyphens? = null,
        platformStyle: PlatformTextStyle? = null,
        textMotion: TextMotion? = null,
    ): TextStyle {
        val mergedSpanStyle: SpanStyle =
            spanStyle.fastMerge(
                color = color,
                brush = null,
                alpha = Float.NaN,
                fontSize = fontSize,
                fontWeight = fontWeight,
                fontStyle = fontStyle,
                fontSynthesis = fontSynthesis,
                fontFamily = fontFamily,
                fontFeatureSettings = fontFeatureSettings,
                letterSpacing = letterSpacing,
                baselineShift = baselineShift,
                textGeometricTransform = textGeometricTransform,
                localeList = localeList,
                background = background,
                textDecoration = textDecoration,
                shadow = shadow,
                platformStyle = platformStyle?.spanStyle,
                drawStyle = drawStyle,
            )
        val mergedParagraphStyle: ParagraphStyle =

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-765-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 800–834)

            paragraphStyle.fastMerge(
                textAlign = textAlign ?: TextAlign.Unspecified,
                textDirection = textDirection ?: TextDirection.Unspecified,
                lineHeight = lineHeight,
                textIndent = textIndent,
                platformStyle = platformStyle?.paragraphStyle,
                lineHeightStyle = lineHeightStyle,
                lineBreak = lineBreak ?: LineBreak.Unspecified,
                hyphens = hyphens ?: Hyphens.Unspecified,
                textMotion = textMotion,
            )
        if (spanStyle === mergedSpanStyle && paragraphStyle === mergedParagraphStyle) {
            return this
        }
        return TextStyle(
            spanStyle = mergedSpanStyle,
            paragraphStyle = mergedParagraphStyle,
            platformStyle =
                mergePlatformStyle(mergedSpanStyle, mergedParagraphStyle, platformStyle),
        )
    }

    /**
     * Returns a new text style that is a combination of this style and the given [other] style.
     *
     * @see merge
     */
    @Stable
    public fun merge(other: SpanStyle): TextStyle {
        val mergedSpan = spanStyle.merge(other)
        if (mergedSpan === spanStyle) return this
        val mergedPlatform =
            if (
                other.platformStyle == null || mergedSpan.platformStyle == spanStyle.platformStyle
            ) {

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-800-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 835–869)

                this.platformStyle
            } else {
                createPlatformTextStyleInternal(
                    mergedSpan.platformStyle,
                    paragraphStyle.platformStyle,
                )
            }
        return TextStyle(
            spanStyle = mergedSpan,
            paragraphStyle = paragraphStyle,
            platformStyle = mergedPlatform,
        )
    }

    /**
     * Returns a new text style that is a combination of this style and the given [other] style.
     *
     * @see merge
     */
    @Stable
    public fun merge(other: ParagraphStyle): TextStyle {
        val mergedPara = paragraphStyle.merge(other)
        if (mergedPara === paragraphStyle) return this
        val mergedPlatform =
            if (
                other.platformStyle == null ||
                    mergedPara.platformStyle == paragraphStyle.platformStyle
            ) {
                this.platformStyle
            } else {
                createPlatformTextStyleInternal(
                    spanStyle.platformStyle,
                    mergedPara.platformStyle,
                )
            }

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-835-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 870–904)

        return TextStyle(
            spanStyle = spanStyle,
            paragraphStyle = mergedPara,
            platformStyle = mergedPlatform,
        )
    }

    /** Plus operator overload that applies a [merge]. */
    @Stable public operator fun plus(other: TextStyle): TextStyle = this.merge(other)

    /** Plus operator overload that applies a [merge]. */
    @Stable public operator fun plus(other: ParagraphStyle): TextStyle = this.merge(other)

    /** Plus operator overload that applies a [merge]. */
    @Stable public operator fun plus(other: SpanStyle): TextStyle = this.merge(other)

    @Deprecated(
        "TextStyle copy constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "copy constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        color: Color = this.spanStyle.color,
        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,
        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-870-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 905–939)

        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        textAlign: TextAlign? = this.paragraphStyle.textAlign,
        textDirection: TextDirection? = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
    ): TextStyle {
        return TextStyle(
            spanStyle =
                // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                this.spanStyle.copy(
                    color = color,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,
                    fontFeatureSettings = fontFeatureSettings,
                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,
                    textDecoration = textDecoration,
                    shadow = shadow,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign ?: TextAlign.Unspecified,
                    textDirection = textDirection ?: TextDirection.Unspecified,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = this.paragraphStyle.platformStyle,
                    lineHeightStyle = this.lineHeightStyle,
                    lineBreak = this.lineBreak,

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-905-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 940–974)

                    hyphens = this.hyphens,
                    textMotion = this.textMotion,
                ),
            platformStyle = this.platformStyle,
        )
    }

    @Deprecated(
        "TextStyle copy constructors that do not take new stable parameters " +
            "like LineHeightStyle, LineBreak, Hyphens are deprecated. Please use the new stable " +
            "copy constructor.",
        level = DeprecationLevel.HIDDEN,
    )
    public fun copy(
        color: Color = this.spanStyle.color,
        fontSize: TextUnit = this.spanStyle.fontSize,
        fontWeight: FontWeight? = this.spanStyle.fontWeight,
        fontStyle: FontStyle? = this.spanStyle.fontStyle,
        fontSynthesis: FontSynthesis? = this.spanStyle.fontSynthesis,
        fontFamily: FontFamily? = this.spanStyle.fontFamily,
        fontFeatureSettings: String? = this.spanStyle.fontFeatureSettings,
        letterSpacing: TextUnit = this.spanStyle.letterSpacing,
        baselineShift: BaselineShift? = this.spanStyle.baselineShift,
        textGeometricTransform: TextGeometricTransform? = this.spanStyle.textGeometricTransform,
        localeList: LocaleList? = this.spanStyle.localeList,
        background: Color = this.spanStyle.background,
        textDecoration: TextDecoration? = this.spanStyle.textDecoration,
        shadow: Shadow? = this.spanStyle.shadow,
        textAlign: TextAlign? = this.paragraphStyle.textAlign,
        textDirection: TextDirection? = this.paragraphStyle.textDirection,
        lineHeight: TextUnit = this.paragraphStyle.lineHeight,
        textIndent: TextIndent? = this.paragraphStyle.textIndent,
        platformStyle: PlatformTextStyle? = this.platformStyle,
        lineHeightStyle: LineHeightStyle? = this.paragraphStyle.lineHeightStyle,
    ): TextStyle {

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-940-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)

## androidx.compose.ui.text TextStyle.kt source (lines 975–1009)

        return TextStyle(
            spanStyle =
                // SpanStyle.copy preserves existing brush when color == this.spanStyle.color.
                this.spanStyle.copy(
                    color = color,
                    fontSize = fontSize,
                    fontWeight = fontWeight,
                    fontStyle = fontStyle,
                    fontSynthesis = fontSynthesis,
                    fontFamily = fontFamily,
                    fontFeatureSettings = fontFeatureSettings,
                    letterSpacing = letterSpacing,
                    baselineShift = baselineShift,
                    textGeometricTransform = textGeometricTransform,
                    localeList = localeList,
                    background = background,
                    textDecoration = textDecoration,
                    shadow = shadow,
                    platformStyle = platformStyle?.spanStyle,
                ),
            paragraphStyle =
                createParagraphStyle(
                    textAlign = textAlign ?: TextAlign.Unspecified,
                    textDirection = textDirection ?: TextDirection.Unspecified,
                    lineHeight = lineHeight,
                    textIndent = textIndent,
                    platformStyle = platformStyle?.paragraphStyle,
                    lineHeightStyle = lineHeightStyle,
                    lineBreak = this.lineBreak,
                    hyphens = this.hyphens,
                    textMotion = this.textMotion,
                ),
            platformStyle = platformStyle,
        )
    }

Sources: [live-androidx-ui-ui-text-ui-text-textstyle-lines-975-source](https://android.googlesource.com/platform/frameworks/support/+/601f27cca03041eb8af7099fad8f20e3a0e13e9d/compose/ui/ui-text/src/commonMain/kotlin/androidx/compose/ui/text/TextStyle.kt)
