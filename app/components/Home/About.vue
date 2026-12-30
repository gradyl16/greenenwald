<template>
  <BaseSection title="About">
    <div
      class="flex flex-col items-center gap-6 sm:flex-row-reverse sm:items-start lg:gap-8"
    >
      <PagePortrait class="about-portrait shrink-0" />
      <div>
        <ProseP>
          Welcome, visitor! I am a Ph.D. candidate in the Siebel School of
          Computing and Data Science at the University of Illinois
          Urbana-Champaign, advised by Professor

          <ProseA href="https://nikita-phd.pages.dev" underline
            >Nikita Borisov</ProseA
          >. I focus on studying the online advertising ecosystem's effect on
          user privacy. In particular, my primary area of research is
          adversarial tracking on the Web. A core ideal of mine is that my work
          has <em>impact</em>—my contributions should enable an ordinary person
          to navigate the Internet more safely, without the need for
          hypervigilance or extensive client modifications. Overall, I aim to
          improve user quality of life through the development of
          privacy-enhancing technologies and the study of emerging tracking
          paradigms.
        </ProseP>
        <ProseP class="mt-3">
          While my work is important to me, so are my hobbies. I am an avid
          distance runner, working up to my first marathon. I am also a
          locksport enthusiast (physical security counts too!). I've recently
          picked up a few other activities, like playing guitar and knitting. On
          the technical side of things, I am working on setting up the perfect
          homelab, complete with self-hosted, high-performance services, and
          robust security infrastructure. To stay practically engaged, I like to
          challenge myself with CTFs and hackathons. I am interested in almost
          anything that stimulates the mind, so feel free to reach out for a
          conversation!
        </ProseP>
      </div>
    </div>
  </BaseSection>
</template>
