<template>
  <div class="balloon-x">
    <div
      class="balloon-y"
    >
      <app-image
        :width="159"
        :height="243"
        src="/images/air-balloon.png"
        sizes="159px"
      />
    </div>
  </div>
</template>

<style lang="css" scoped>
.balloon-x {
  margin-block-end: 2em;

  @media (--viewport-md) {
    margin-block: 6em 0;
  }

  animation: 15s balloon-x infinite cubic-bezier(0.02, 0.01, 0.21, 1);

  @media (--viewport-md) {
    animation-name: balloon-x-large;
  }
}

.balloon-y {
  animation: 20s balloon-y infinite cubic-bezier(0.02, 0.01, 0.21, 1);

  @media (--viewport-md) {
    animation-name: balloon-y-large;
  }
}

@keyframes balloon-y {
  50% {
    translate: 8rem 0;
    animation-timing-function: cubic-bezier(0.02, 0.01, 0.21, 1);
  }
}

@keyframes balloon-x {
  50% {
    translate: 0 2rem;
    animation-timing-function: cubic-bezier(0.3, 0.27, 0.07, 1.64);
  }
}

@keyframes balloon-y-large {
  50% {
    translate: 0 -8rem;
    animation-timing-function: cubic-bezier(0.3, 0.27, 0.07, 1.64);
  }
}

@keyframes balloon-x-large {
  50% {
    translate: -2rem 0;
    animation-timing-function: cubic-bezier(0.02, 0.01, 0.21, 1);
  }
}
</style>
