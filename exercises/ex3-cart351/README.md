# EXERCISE 3 READ ME
## ROUTE 3
### Query
I selected all entries in the collection where the after_mood is positive by using the $in operator which I found by searching through the mongodb operators page. What this operators does is it selects the documents where the value of a field equals any value a the specified array. The array I used was the array of positive_moods in the server.py file and what I did was I checked which after_moods were included in the positive_moods array. 
### Visualization
I wanted to created a dotted horizontal bar graph where each colour is associated with an after_mood. The vertical alignment is arranged based on the mood as well and it is sorted based on the order of mood in the positive mood array. So starting from happy to well
<img width="1897" height="262" alt="image" src="https://github.com/user-attachments/assets/96c4cc87-de86-416c-a214-8167c6713faf" />

## ROUTE 4
### Query
I selected all entries in the collection and sorted each entry by its event name meaning the entries were ordered in the alphabetical order of the event name. I did so my using the sort method after find all the entries
### Visualization
I created another bar graph but this time I organized the y axis by the days of the week and each colour is associated with a specific event. My goal for this visualisation was to see the patterns in the data easily. For example, you can tell that Monday and Saturday had the most amounts of baking a chocolate cake(the turquoise lines).
<img width="1896" height="535" alt="image" src="https://github.com/user-attachments/assets/386c216f-70db-476e-831a-8892dab239fb" />

## ROUTE 5
### Query
I selected all entries in the collection that occur on a Monday or a Tuesday by using the $or operator and sorted them by the event_affect_strength using the sort method.
### Visualization
I lined up triangles that followed the sorting of the event_affect_strength. The higher the event_affect_strength, the taller the triangle and the redder it becomes. I also separated the Monday and Tuesday entries on different vertical spaces. I also make the container scrollable since the shapes were overflowing the container.
<img width="1901" height="476" alt="image" src="https://github.com/user-attachments/assets/f54aacbf-6853-4e86-a3ed-aa1865afdbd5" />

## ROUTE 6
### Query
I selected all entries in the collection where both the start_mood and after_mood fall into the negative category by using the same technique as I did in route 3 which is using the $in operate to check if the start_mood $and the after_mood where included in the negative_mood array. I also sorted the entries by weather in alphabetical order.
### Visualization
I animated a bunch of points that bounce off the container's walls. The points' size and colour are affected the after_mood_strength and each colour is associated with a weather.
<img width="1892" height="600" alt="image" src="https://github.com/user-attachments/assets/2e49a4dd-cde1-4eaf-9552-eb61c972a77b" />






