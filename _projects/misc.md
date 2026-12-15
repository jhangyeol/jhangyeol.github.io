---
layout: page
title: misc.
description: Small interactive demos and side projects.
permalink: /projects/misc/
importance: 99
horizontal: false
---

<!-- Lists every project with "category: misc." -->
<div class="projects">

{% assign misc_projects = site.projects | where: "category", "misc." | sort: "importance" %}
{% include project_cards.liquid projects=misc_projects %}

</div>
