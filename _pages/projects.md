---
layout: page
title: projects
permalink: /projects/
nav: true
nav_order: 3
horizontal: false
---

<!-- pages/projects.md -->
<!-- Projects with a category (e.g. "misc.") are listed on their own page, reached through a card here: see _projects/misc.md -->
<div class="projects">

{% assign main_projects = site.projects | where_exp: "project", "project.category == nil" | sort: "importance" %}
{% include project_cards.liquid projects=main_projects %}

</div>
