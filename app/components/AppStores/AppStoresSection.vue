<script lang="ts" setup>
let themeColor = '#000'
const updateTheme = () => {
  themeColor = themeColor === '#000' ? '#f0f' : '#000'
  document.documentElement.style.setProperty('--color-black', themeColor)
}
</script>

<template>
  <section
    class="app-stores"
    aria-labelledby="app-stores-title"
  >
    <center-wrapper size="lg">
      <div class="wrapper">
        <div class="image-wrapper">
          <app-image
            class="mood"
            src="/images/arcarde.png"
            :width="500"
            :height="560"
            sizes="100vw sm:75vw md:33vw lg:500px"
          />

          <button
            class="btn-theme"
            @click="updateTheme"
          >
            <app-image
              src="/images/arcarde-button.png"
              :width="36"
              :height="34"
              :alt="$t('play')"
              sizes="36px"
            />
          </button>
        </div>
        <div class="text">
          <h1 id="app-stores-title">
            {{ $t("loesjeApp") }}
          </h1>
          <p>
            {{ $t("appIntro") }}
          </p>
          <p>
            {{ $t("appDescription") }}
          </p>
          <div class="buttons">
            <app-button
              to="https://itunes.apple.com/nl/app/loesje-posters/id910472463?l=nl&amp;ls=1&amp;mt=8"
              :external="true"
            >
              {{ $t("viewApp") }}
            </app-button>
          </div>
        </div>
      </div>
    </center-wrapper>
  </section>
</template>

<style lang="css" scoped>
.app-stores {
  @mixin block;
  @mixin clearfix;
}

.wrapper {
  position: relative;
  display: flex;
  flex-direction: column;

  @media (--viewport-lg) {
    display: block;
  }
}

.buttons {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5em;
}

.image-wrapper {
  position: relative;
  margin: 0 auto;

  @media (--viewport-lg) {
    float: inline-end;
    margin-block-end: 2em;
    shape-outside: polygon(85% 0%, 0% 100%, 85% 100%);
    shape-image-threshold: 10%;
    shape-margin: 8em;
  }
}

.text {
  order: -1;
  padding: 4em 0 1em;
}

.btn-theme {
  position: absolute;
  inset-block-end: 30%;
  inset-inline-end: 50%;
  inline-size: 2em;
  block-size: 2em;
  margin-inline-end: 3em;
}
</style>
