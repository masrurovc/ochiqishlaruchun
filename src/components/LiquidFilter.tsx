export default function LiquidFilter({ id }: { id: string }) {
  return (
    <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true">
      <filter id={id} x="0" y="0" width="100%" height="100%" filterUnits="objectBoundingBox" primitiveUnits="userSpaceOnUse" colorInterpolationFilters="sRGB">
        <feGaussianBlur in="SourceGraphic" stdDeviation="2.6" result="soft" />
        <feImage id={id + '-map'} x="0" y="0" width="1" height="1" preserveAspectRatio="none" result="map" />
        <feDisplacementMap id={id + '-bend'} in="soft" in2="map" scale="0" xChannelSelector="R" yChannelSelector="G" result="bent" />
        <feColorMatrix in="bent" type="saturate" values="1.7" result="rich" />
        {/* What is bright behind the glass is held back, so that white words stay readable over white paper. */}
        <feComponentTransfer in="rich"><feFuncR type="table" tableValues="0 .25 .33 .37" /><feFuncG type="table" tableValues="0 .27 .35 .41" /><feFuncB type="table" tableValues="0 .36 .5 .6" /></feComponentTransfer>
      </filter>
    </svg>
  )
}
