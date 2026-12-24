from django.core.exceptions import ValidationError
from django.db import models
from .modelUtils import get_upload_path, filefieldFileName

from ordered_model.models import OrderedModel

class ImageAlbum(models.Model):
  name = models.CharField(blank=True, max_length=255)

  def __str__(self) -> str:
     return self.name

  def default(self):
      return self.images.filter(default=True).first()

  def thumbnails(self):
      return self.images.filter(width__lt=100, height_lt=100)

class Image(models.Model):
  name = models.CharField(max_length=255)
  image = models.ImageField(upload_to=get_upload_path)
  default = models.BooleanField(default=False)
  width = models.FloatField(default=100)
  height = models.FloatField(default=100)
  album = models.ForeignKey(ImageAlbum, related_name='images', on_delete=models.CASCADE)

  def __str__(self) -> str:
     return filefieldFileName(self.image)

class Skill(models.Model):
  name = models.CharField(max_length= 100, unique=True)
  imageURL = models.URLField(default="#")

  def __str__(self) -> str:
     return f"{self.name}"

class Project(OrderedModel):
  class AwardLevel(models.TextChoices):
    GOLD = "gold", "Gold"
    SILVER = "silver", "Silver"
    BRONZE = "bronze", "Bronze"

  title = models.CharField(max_length=255)
  abstract = models.TextField(blank=True, default="")
  # maps to about for now
  details = models.TextField(blank=True, default="")
  demoURL = models.URLField(blank=True, default="#")
  codeURL = models.URLField(blank=True, default="#")
  # maps to videoID in frontend for now
  videoURL = models.URLField(blank=True, default="#")
  album = models.OneToOneField(ImageAlbum, related_name='model', on_delete=models.SET_NULL, blank=True, null=True)
  hasVideo = models.BooleanField(default=False)
  isFeatured = models.BooleanField(default=False)
  tech_skills = models.ManyToManyField(Skill, related_name='projects')
  award = models.CharField(blank=True, default="", max_length=100, help_text="Short name, such as: Best of Expo")
  awardDetail = models.CharField(blank=True, default="", max_length=100, help_text="Second line, such as: Master's category")
  awardLevel = models.CharField(blank=True, default="", max_length=10, choices=AwardLevel.choices, help_text="Sets the badge color. Needed when there is an award.")

  def clean(self):
    super().clean()
    if self.award and not self.awardLevel:
      raise ValidationError("Choose an award level, so the badge has a color.")

  def __str__(self) -> str:
     return f"{self.title}"

class Resume(models.Model):
  pdf = models.FileField(upload_to="resumes")
  showcase = models.BooleanField(default=False)

  def __str__(self) -> str:
     return filefieldFileName(self.pdf)
