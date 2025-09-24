import time
import random

def type_lyric(line, base_delay=0.065):
    """Print characters one by one with slight random delay"""
    for char in line:
        print(char, end="", flush=True)
        time.sleep(base_delay + random.uniform(-0.02, 0.02))
    print()

def music_animation():
    """Small animation before starting lyrics"""
    for i in range(3):
        print("♪ ♫ Loading Lyrics... ♪ ♫", end="\r")
        time.sleep(0.5)
        print(" " * 30, end="\r")  # clear line
        time.sleep(0.5)

def print_lyrics():
    lyrics = [
        "Dil jo tumhara hai,",
        "Kaisa bechara hai,",
        "Maane na besharam, bilkul khatara hai,",
        "Tu kare dil beqaraar,",
        "Kyun karoon main tujhse pyar"
    ]

    delays = [1.5, 1.5, 2.0, 1.8, 2.3]

    music_animation()
    time.sleep(1)

    for i, line in enumerate(lyrics):
        type_lyric(line)
        time.sleep(delays[i])

# Run program
if __name__ == "__main__":
    print_lyrics()
