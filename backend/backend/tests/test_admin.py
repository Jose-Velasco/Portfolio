from django.contrib.auth import get_user_model
from django.test import TestCase
from django.urls import reverse

from backend.models import Project, Skill

class ProjectListPageTests(TestCase):
  @classmethod
  def setUpTestData(cls):
    cls.admin_user = get_user_model().objects.create_superuser("admin", password="password")
    cls.project = Project.objects.create(title="URBAN-SYN", award="Best of Expo", awardLevel="gold")
    cls.url = reverse("admin:backend_project_changelist")

  def setUp(self):
    self.client.force_login(self.admin_user)

  def save_list(self, **row):
    return self.client.post(self.url, {
      "form-TOTAL_FORMS": "1",
      "form-INITIAL_FORMS": "1",
      "form-0-id": str(self.project.id),
      "_save": "Save",
      **row,
    })

  def test_shows_award(self):
    self.assertContains(self.client.get(self.url), "Best of Expo")

  def test_featured_can_be_turned_on_and_off_from_the_list(self):
    self.save_list(**{"form-0-isFeatured": "on"})
    self.project.refresh_from_db()
    self.assertTrue(self.project.isFeatured)

    self.save_list()
    self.project.refresh_from_db()
    self.assertFalse(self.project.isFeatured)

  def test_award_without_level_shows_an_error_and_is_not_saved(self):
    url = reverse("admin:backend_project_change", args=[self.project.id])
    response = self.client.post(url, {"title": "URBAN-SYN", "award": "Changed", "awardLevel": ""})
    self.assertContains(response, "Choose an award level")
    self.project.refresh_from_db()
    self.assertEqual(self.project.award, "Best of Expo")

class AddProjectPageTests(TestCase):
  def test_new_project_saves_with_the_prefilled_links(self):
    self.client.force_login(get_user_model().objects.create_superuser("admin", password="password"))
    url = reverse("admin:backend_project_add")
    form = self.client.get(url).context["adminform"].form
    links = {name: form[name].value() for name in ("demoURL", "codeURL", "videoURL")}

    self.client.post(url, {"title": "URBAN-SYN", "tech_skills": [Skill.objects.first().id], **links})

    self.assertTrue(Project.objects.filter(title="URBAN-SYN", demoURL="", codeURL="", videoURL="").exists())
