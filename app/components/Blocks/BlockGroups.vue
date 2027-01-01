<template>
  <div class="groups">
    <center-wrapper size="md">
      <div class="center">
        <div class="wrapper">
          <div class="image-wrapper">
            <app-image
              src="/images/nederland.png"
              :width="565"
              :height="600"
              class="mood"
              sizes="100vw md:80vw lg:565"
            />
          </div>
          <div class="text">
            <h1>{{ $t("groupsHeading") }}</h1>
            <p>
              {{ $t("groupsDescription") }}
            </p>
            <app-button to="/doe-mee/lokale-groepen">
              {{ $t("joinWriting") }}
            </app-button>
          </div>
        </div>
      </div>
    </center-wrapper>
  </div>
</template>

<style lang="css" scoped>
.groups {
  @mixin block;
  @mixin clearfix;
}

.wrapper {
  display: flex;
  flex-direction: column;

  @media (--viewport-lg) {
    display: block;
  }
}

.image-wrapper {
  margin-block-end: 2em;

  @media (--viewport-lg) {
    float: inline-end;
    shape-outside: url("/images/nederland.png");
    shape-image-threshold: 10%;
    shape-margin: 2em;
  }
}

.text {
  order: -1;

  @media (--viewport-lg) {
    padding-block-start: 6em;
  }
}
</style>
