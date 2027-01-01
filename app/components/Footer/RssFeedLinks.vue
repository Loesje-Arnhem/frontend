<template>
  <div class="app">
    <h2>{{ $t("rssFeeds") }}</h2>
    <ul class="list">
      <li>
        <nuxt-link
          class="link"
          to="/rss/posts"
          :external="true"
        >
          <app-icon
            icon="rss"
            :width="16"
            :height="16"
            class="icon"
          />
          {{ $t("posts") }}
        </nuxt-link>
      </li>
      <li>
        <nuxt-link
          class="link"
          to="/rss/posters"
          :external="true"
        >
          <app-icon
            icon="rss"
            :width="16"
            :height="16"
            class="icon"
          />
          {{ $t("posters") }}
        </nuxt-link>
      </li>
    </ul>
  </div>
</template>

<style lang="css" scoped>
.list {
  @mixin list-reset;
}

.link {
  display: flex;
  gap: 0.5em;
  margin-block-end: 0.5em;
}

.icon {
  translate: 0 0.25em;
}
</style>
