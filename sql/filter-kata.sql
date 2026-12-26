alter table public.activities add constraint activities_sopan
  check (concat_ws(' ', title, description) !~* '\m(anjing|anjg|anjir|bangsat|bajingan|kontol|kntl|memek|mmk|ngentot|ngntd|jancok|jancuk|asu|tolol|goblok|goblog|perek|lonte|pepek|jembut|kampret|fuck|fucking|shit|bitch|asshole|bastard|dick|pussy)(nya|lu|mu)?\M') not valid;

alter table public.categories add constraint categories_sopan
  check (name !~* '\m(anjing|anjg|anjir|bangsat|bajingan|kontol|kntl|memek|mmk|ngentot|ngntd|jancok|jancuk|asu|tolol|goblok|goblog|perek|lonte|pepek|jembut|kampret|fuck|fucking|shit|bitch|asshole|bastard|dick|pussy)(nya|lu|mu)?\M') not valid;
