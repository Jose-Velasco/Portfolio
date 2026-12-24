from django.test import TestCase

from backend.models import Image, Project

PROJECTS_URL = "/portfolio/api/projects/"

class ProjectListTests(TestCase):
  def get_only_project(self):
    response = self.client.get(PROJECTS_URL)
    self.assertEqual(response.status_code, 200)
    self.assertEqual(len(response.json()), 1)
    return response.json()[0]

  def test_sends_project_id(self):
    project = Project.objects.create(title="URBAN-SYN")
    self.assertEqual(self.get_only_project()["id"], project.id)

  def test_sends_award_fields(self):
    Project.objects.create(
      title="URBAN-SYN", award="Best of Expo", awardDetail="Master's category", awardLevel="gold"
    )
    data = self.get_only_project()
    self.assertEqual(data["award"], "Best of Expo")
    self.assertEqual(data["awardDetail"], "Master's category")
    self.assertEqual(data["awardLevel"], "gold")

  def test_award_fields_are_empty_without_an_award(self):
    Project.objects.create(title="CTF Platform")
    data = self.get_only_project()
    for field in ("award", "awardDetail", "awardLevel"):
      with self.subTest(field=field):
        self.assertEqual(data[field], "")

  def test_sends_image_name(self):
    project = Project.objects.create(title="URBAN-SYN")
    Image.objects.create(name="Road encoder diagram", image="projects/images/encoder.png", album=project.album)
    image = self.get_only_project()["album"]["images"][0]
    self.assertEqual(image["name"], "Road encoder diagram")
    self.assertTrue(image["image"].endswith("/media/projects/images/encoder.png"))

  def test_still_sends_thumbnail_url(self):
    project = Project.objects.create(title="URBAN-SYN")
    Image.objects.create(name="City map", image="projects/images/map.png", default=True, album=project.album)
    self.assertEqual(
      self.get_only_project()["album"]["thumbnail"], "http://testserver/media/projects/images/map.png"
    )

  def test_project_with_deleted_album_still_loads(self):
    project = Project.objects.create(title="URBAN-SYN")
    project.album.delete()
    self.assertIsNone(self.get_only_project()["album"])
